import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { NewsData } from "@/lib/googleSheetsCMS";
import { ArrowRight, Newspaper, Clock, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ShimmerCard } from "@/components/ui/ShimmerCard";

const NewsIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: newsItems, loading } = useGoogleSheetsData<NewsData>({ sheetName: "News" });

    const sortedNews = [...newsItems].sort((a, b) => new Date(b.date || "").getTime() - new Date(a.date || "").getTime());

    const formatDate = (dateStr: string, style: "long" | "short" = "long") =>
        new Date(dateStr).toLocaleDateString(language === "ru" ? "ru" : language === "kk" ? "kk" : "en", {
            year: "numeric",
            month: style === "long" ? "long" : "short",
            day: "numeric",
        });

    const estimateReadTime = (text: string) => Math.max(1, Math.ceil((text || "").split(" ").length / 200));

    return (
        <PageSkeleton
            title="news_title"
            description="news_desc"
            breadcrumbs={[{ label: get("news_breadcrumb") }]}
        >
            <section className="py-16 md:py-24 bg-background relative overflow-hidden">
                {/* Background accents */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/[0.03] rounded-full blur-[120px]" />
                </div>

                <div className="container mx-auto px-4 md:px-6 max-w-5xl relative">
                    {loading && (
                        <div className="space-y-6">
                            <ShimmerCard variant="wide" count={1} />
                            <ShimmerCard variant="news" count={3} />
                        </div>
                    )}

                    {!loading && (
                        <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                            {/* Featured article */}
                            {sortedNews.length > 0 && (
                                <motion.div variants={cardVariants} className="mb-10">
                                    <Link to={`/news/${sortedNews[0].id}`} className="block group">
                                        <div className="relative rounded-3xl overflow-hidden border border-primary/15 bg-gradient-to-br from-primary/[0.06] via-card to-primary/[0.03] hover:border-primary/30 transition-all duration-400">
                                            {/* Accent bar */}
                                            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-primary via-blue-400 to-primary/50" />

                                            <div className="p-8 md:p-12 pl-10 md:pl-14">
                                                <div className="flex items-center gap-3 mb-5">
                                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                                                        <Sparkles className="w-3 h-3" />
                                                        Latest
                                                    </span>
                                                    <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                                                        <Newspaper className="w-3.5 h-3.5 text-primary" />
                                                        <time>{formatDate(sortedNews[0].date)}</time>
                                                    </span>
                                                </div>

                                                <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-4 group-hover:text-primary transition-colors leading-tight">
                                                    {pickLocalized(sortedNews[0], "title", language, "")}
                                                </h2>

                                                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mb-6">
                                                    {pickLocalized(sortedNews[0], "excerpt", language, "")}
                                                </p>

                                                <div className="flex items-center gap-4">
                                                    <span className="inline-flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                                                        Read Article <ArrowRight className="w-4 h-4" />
                                                    </span>
                                                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                                        <Clock className="w-3 h-3" />
                                                        {estimateReadTime(pickLocalized(sortedNews[0], "excerpt", language, ""))} min read
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            )}

                            {/* Remaining articles in 2-column grid */}
                            <div className="grid md:grid-cols-2 gap-5">
                                {sortedNews.slice(1).map((n, i) => (
                                    <motion.div key={n.id || i} variants={cardVariants}>
                                        <Link to={`/news/${n.id}`} className="block group h-full">
                                            <div className="glow-card p-6 md:p-7 h-full flex flex-col">
                                                {/* Date pill */}
                                                <div className="flex items-center justify-between mb-4">
                                                    <time className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                                                        <Newspaper className="w-3 h-3 text-primary/60" />
                                                        {formatDate(n.date, "short")}
                                                    </time>
                                                    <span className="flex items-center gap-1 text-[11px] text-muted-foreground">
                                                        <Clock className="w-3 h-3" />
                                                        {estimateReadTime(pickLocalized(n, "excerpt", language, ""))} min
                                                    </span>
                                                </div>

                                                <h3 className="text-lg font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors flex-1 leading-snug">
                                                    {pickLocalized(n, "title", language, "")}
                                                </h3>

                                                <p className="text-muted-foreground text-sm mb-4 line-clamp-2 leading-relaxed">
                                                    {pickLocalized(n, "excerpt", language, "")}
                                                </p>

                                                <span className="inline-flex items-center gap-1.5 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-all mt-auto">
                                                    Read more <ArrowRight className="w-3.5 h-3.5" />
                                                </span>
                                            </div>
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
        </PageSkeleton>
    );
};

export default NewsIndex;
