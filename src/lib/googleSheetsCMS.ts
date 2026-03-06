/**
 * Google Sheets CMS — Types & Utilities for JIHC College
 */

import { getGoogleSheetsBaseUrl } from './googleSheetsApiUrl';

// ─── Fetch Utilities ───────────────────────────────────────────

/**
 * Fetch rows from a Google Sheet tab
 */
export async function fetchSheetData<T = any>(
  sheetName: string,
  filter?: Record<string, string>
): Promise<T[]> {
  const baseUrl = getGoogleSheetsBaseUrl();
  if (!baseUrl) {
    console.warn(`[CMS] Google Script URL not configured. Sheet: ${sheetName}`);
    return [];
  }

  try {
    let url = `${baseUrl}?path=/api/${sheetName}`;

    if (filter) {
      const params = new URLSearchParams(filter);
      url += `&${params.toString()}`;
    }

    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error);
    }

    return result.rows || [];
  } catch (error) {
    console.error(`[CMS] Error fetching ${sheetName}:`, error);
    return [];
  }
}

/**
 * Fetch a single row by ID
 */
export async function fetchSheetItem<T = any>(
  sheetName: string,
  rowId: number | string
): Promise<T | null> {
  const baseUrl = getGoogleSheetsBaseUrl();
  if (!baseUrl) {
    console.warn(`[CMS] Google Script URL not configured. Sheet: ${sheetName}, ID: ${rowId}`);
    return null;
  }

  try {
    const url = `${baseUrl}?path=/api/${sheetName}/${rowId}`;

    const response = await fetch(url, {
      method: 'GET',
      mode: 'cors',
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    if (result.error) {
      throw new Error(result.error);
    }

    return result;
  } catch (error) {
    console.error(`[CMS] Error fetching ${sheetName}/${rowId}:`, error);
    return null;
  }
}

/**
 * Fetch by field value
 */
export async function fetchSheetByField<T = any>(
  sheetName: string,
  fieldValue: string
): Promise<T | null> {
  const data = await fetchSheetData<T>(sheetName, { field: fieldValue });
  return data.length > 0 ? data[0] : null;
}

// ─── Type Definitions ──────────────────────────────────────────

// --- Existing types (kept for backward compatibility) ---

export interface HeroData {
  field: string;
  title: string;
  subtitle: string;
  cta_primary_text: string;
  cta_primary_link: string;
  cta_secondary_text: string;
  cta_secondary_link: string;
  badge_text: string;
  stats_value_1: string;
  stats_label_1: string;
  stats_value_2: string;
  stats_label_2: string;
  stats_value_3: string;
  stats_label_3: string;
}

export interface StatData {
  id: string;
  value: string;
  label: string;
  icon?: string;
  order: string;
}

export interface CopyData {
  key: string;
  value?: string;
  en?: string;
  ru?: string;
  kk?: string;
  description?: string;
}

export interface ContactData {
  field: string;
  value: string;
}

export interface SEOData {
  field: string;
  value: string;
}

// --- New college-specific types ---

export interface NavigationData {
  id: string;
  parent_id: string;
  label_en: string;
  label_ru: string;
  label_kk: string;
  href: string;
  order: string;
  icon: string;
  visible: string; // "TRUE" or "FALSE"
}

export interface PageData {
  slug: string;
  title_en: string;
  title_ru: string;
  title_kk: string;
  description_en: string;
  description_ru: string;
  description_kk: string;
  hero_image: string;
  content_blocks: string; // JSON string
}

export interface NewsData {
  id: string;
  title_en: string;
  title_ru: string;
  title_kk: string;
  excerpt_en: string;
  excerpt_ru: string;
  excerpt_kk: string;
  content_en: string;
  content_ru: string;
  content_kk: string;
  date: string;
  category: string;
  image_url: string;
  published: string; // "TRUE" or "FALSE"
}

export interface DocumentData {
  id: string;
  title_en: string;
  title_ru: string;
  title_kk: string;
  category: string;
  file_url: string;
  date: string;
  order: string;
}

export interface EventData {
  id: string;
  title_en: string;
  title_ru: string;
  title_kk: string;
  description_en: string;
  description_ru: string;
  description_kk: string;
  date_start: string;
  date_end: string;
  location: string;
  category: string;
  image_url: string;
}

export interface SpecialtyData {
  id: string;
  code: string;
  name_en: string;
  name_ru: string;
  name_kk: string;
  description_en: string;
  description_ru: string;
  description_kk: string;
  duration: string;
  qualification_en: string;
  qualification_ru: string;
  qualification_kk: string;
  qualification: string; // legacy fallback
  department: string;
  career_en: string;
  career_ru: string;
  career_kk: string;
  subjects_en: string; // comma-separated
  subjects_ru: string;
  subjects_kk: string;
  icon: string; // lucide icon name
  order: string;
}

export interface InfrastructureData {
  id: string;
  name_en: string;
  name_ru: string;
  name_kk: string;
  description_en: string;
  description_ru: string;
  description_kk: string;
  type: string;
  image_url: string;
  features: string; // comma-separated
  order: string;
}

// --- Legacy types (kept for backward-compat, can be removed later) ---

export interface ServiceData {
  id: string;
  category: 'fintech' | 'healthcare';
  title: string;
  description: string;
  feature_1: string;
  feature_2: string;
  feature_3: string;
  feature_4: string;
  icon: string;
}

export interface TestimonialData {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  active: string;
}

export interface CaseData {
  id: string;
  title: string;
  category: string;
  description: string;
  tag_1: string;
  tag_2: string;
  tag_3: string;
  tag_4: string;
  color: 'fintech' | 'healthcare';
  image_url?: string;
}

export interface OfferingData {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: string;
}

export interface WhyUsData {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: string;
}
