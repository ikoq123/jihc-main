/**
 * React Query hooks for Google Sheets CMS.
 * Replaces raw useState/useEffect pattern with TanStack Query for:
 * - Automatic caching (staleTime: 5min, gcTime: 30min)
 * - Retry with exponential backoff
 * - Deduplication of concurrent requests
 * - Fallback to local data on error
 */

import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { fetchSheetData, fetchSheetItem } from "@/lib/googleSheetsCMS";

/** Query key factory for Google Sheets queries */
export const sheetsKeys = {
    all: ["sheets"] as const,
    list: (sheetName: string) => [...sheetsKeys.all, "list", sheetName] as const,
    listFiltered: (sheetName: string, filter: Record<string, string>) =>
        [...sheetsKeys.list(sheetName), filter] as const,
    item: (sheetName: string, id: string | number) =>
        [...sheetsKeys.all, "item", sheetName, String(id)] as const,
};

interface UseSheetListOptions<T> {
    /** Name of the Google Sheet tab */
    sheetName: string;
    /** Optional column-value filters */
    filter?: Record<string, string>;
    /** Whether the query is enabled */
    enabled?: boolean;
    /** Fallback data if the query fails or returns empty */
    fallbackData?: T[];
    /** Override staleTime (default: 5 minutes) */
    staleTime?: number;
    /** Additional React Query options */
    queryOptions?: Partial<UseQueryOptions<T[], Error>>;
}

/**
 * Fetch a list of rows from a Google Sheet tab.
 * Uses React Query for caching, deduplication, and retry.
 */
export function useSheetList<T = Record<string, unknown>>({
    sheetName,
    filter,
    enabled = true,
    fallbackData = [],
    staleTime = 1000 * 60 * 5, // 5 minutes
    queryOptions,
}: UseSheetListOptions<T>) {
    const queryKey = filter
        ? sheetsKeys.listFiltered(sheetName, filter)
        : sheetsKeys.list(sheetName);

    const query = useQuery<T[], Error>({
        queryKey,
        queryFn: () => fetchSheetData<T>(sheetName, filter),
        enabled,
        staleTime,
        gcTime: 1000 * 60 * 30, // 30 minutes
        retry: 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
        refetchOnWindowFocus: false,
        ...queryOptions,
    });

    return {
        data: query.data && query.data.length > 0 ? query.data : fallbackData,
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        isFetching: query.isFetching,
        isFromFallback: !query.data || query.data.length === 0,
    };
}

interface UseSheetItemOptions<T> {
    /** Name of the Google Sheet tab */
    sheetName: string;
    /** Row ID to fetch */
    id: string | number;
    /** Whether the query is enabled */
    enabled?: boolean;
    /** Fallback data if the query fails */
    fallbackData?: T | null;
    /** Override staleTime (default: 5 minutes) */
    staleTime?: number;
}

/**
 * Fetch a single row from a Google Sheet by ID.
 */
export function useSheetItem<T = Record<string, unknown>>({
    sheetName,
    id,
    enabled = true,
    fallbackData = null,
    staleTime = 1000 * 60 * 5,
}: UseSheetItemOptions<T>) {
    const query = useQuery<T | null, Error>({
        queryKey: sheetsKeys.item(sheetName, id),
        queryFn: () => fetchSheetItem<T>(sheetName, id),
        enabled: enabled && !!id,
        staleTime,
        gcTime: 1000 * 60 * 30,
        retry: 2,
        retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
        refetchOnWindowFocus: false,
    });

    return {
        data: query.data ?? fallbackData,
        isLoading: query.isLoading,
        isError: query.isError,
        error: query.error,
        isFetching: query.isFetching,
        isFromFallback: !query.data,
    };
}
