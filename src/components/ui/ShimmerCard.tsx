import { motion } from "framer-motion";

interface ShimmerCardProps {
    variant?: "default" | "wide" | "timeline" | "news";
    count?: number;
}

const ShimmerPulse = ({ className }: { className?: string }) => (
    <div className={`bg-muted/60 rounded animate-pulse ${className ?? ""}`} />
);

/** Default card skeleton */
const DefaultCard = () => (
    <div className="rounded-2xl border border-border/30 bg-card p-8 space-y-4">
        <ShimmerPulse className="w-14 h-14 rounded-xl" />
        <ShimmerPulse className="h-6 w-3/4 rounded-lg" />
        <ShimmerPulse className="h-4 w-full rounded-lg" />
        <ShimmerPulse className="h-4 w-2/3 rounded-lg" />
        <div className="flex gap-2 pt-2">
            <ShimmerPulse className="h-7 w-20 rounded-full" />
            <ShimmerPulse className="h-7 w-24 rounded-full" />
        </div>
    </div>
);

/** Wide featured card skeleton */
const WideCard = () => (
    <div className="rounded-3xl border border-border/30 bg-card p-8 md:p-10 space-y-4">
        <div className="flex items-center gap-3 mb-2">
            <ShimmerPulse className="h-5 w-16 rounded-full" />
            <ShimmerPulse className="h-4 w-32 rounded" />
        </div>
        <ShimmerPulse className="h-8 w-4/5 rounded-lg" />
        <ShimmerPulse className="h-5 w-full rounded-lg" />
        <ShimmerPulse className="h-5 w-3/5 rounded-lg" />
    </div>
);

/** Timeline event skeleton */
const TimelineCard = () => (
    <div className="flex items-start gap-5 md:gap-8">
        <ShimmerPulse className="w-20 h-20 md:w-28 md:h-28 rounded-2xl flex-shrink-0" />
        <div className="flex-1 rounded-2xl border border-border/30 bg-card p-5 md:p-6 space-y-3">
            <ShimmerPulse className="h-6 w-3/4 rounded-lg" />
            <div className="flex gap-4">
                <ShimmerPulse className="h-4 w-20 rounded" />
                <ShimmerPulse className="h-4 w-28 rounded" />
            </div>
        </div>
    </div>
);

/** News card skeleton */
const NewsCard = () => (
    <div className="rounded-2xl border border-border/30 bg-card p-6 space-y-3">
        <ShimmerPulse className="h-3 w-24 rounded" />
        <ShimmerPulse className="h-6 w-full rounded-lg" />
        <ShimmerPulse className="h-4 w-4/5 rounded" />
        <ShimmerPulse className="h-4 w-3/5 rounded" />
    </div>
);

const variantMap = {
    default: DefaultCard,
    wide: WideCard,
    timeline: TimelineCard,
    news: NewsCard,
};

/**
 * Shimmer loading skeletons that match page layouts.
 * Replace plain "Loading..." text with animated placeholders.
 */
export const ShimmerCard = ({ variant = "default", count = 3 }: ShimmerCardProps) => {
    const Card = variantMap[variant];
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={
                variant === "timeline"
                    ? "space-y-6"
                    : variant === "wide"
                        ? "space-y-6"
                        : "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            }
        >
            {Array.from({ length: count }).map((_, i) => (
                <Card key={i} />
            ))}
        </motion.div>
    );
};
