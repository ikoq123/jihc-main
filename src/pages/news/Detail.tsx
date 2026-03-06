import { useParams, Link } from "react-router-dom";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { NewsData } from "@/lib/googleSheetsCMS";
import { CalendarDays, ArrowLeft, Share2, Newspaper } from "lucide-react";

const NewsDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: newsItems, loading } = useGoogleSheetsData<NewsData>({ sheetName: "News" });

    // Find the article by id
    const article = newsItems.find(n => String(n.id) === id);

    const title = article ? pickLocalized(article, "title", language, get("news_title")) : get("news_title");
    const content = article ? pickLocalized(article, "content", language, "") : "";
    const excerpt = article ? pickLocalized(article, "excerpt", language, "") : "";
    const date = article?.date || "";
    const body = content || excerpt || "Full article coming soon.";

    const formattedDate = date ? new Date(date).toLocaleDateString("en-US", {
        weekday: "long", year: "numeric", month: "long", day: "numeric"
    }) : "";

    const titleObj = { en: title, ru: title, kk: title };

    return (
        <PageSkeleton
            title={titleObj}
            description={{ en: "", ru: "", kk: "" }}
            breadcrumbs={[
                { label: get("news_breadcrumb"), href: "/news" },
                { label: title },
            ]}
        >
            {/* Magazine-style article layout */}
            <section className="py-12 md:py-20 bg-background">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                        {/* Back link */}
                        <motion.div variants={fadeUpVariants} className="mb-8">
                            <Link to="/news" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1.5">
                                <ArrowLeft className="w-4 h-4" />
                                {get("news_detail_all")}
                            </Link>
                        </motion.div>

                        {/* Article header */}
                        <motion.div variants={fadeUpVariants} className="mb-10">
                            {/* Date + share row */}
                            <div className="flex items-center justify-between mb-6">
                                {date && (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <CalendarDays className="w-4 h-4 text-primary" />
                                        <span className="font-medium">{get("news_detail_published")}:</span>
                                        <span>{formattedDate}</span>
                                    </div>
                                )}
                                <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all border border-border/50">
                                    <Share2 className="w-3.5 h-3.5" />
                                    {get("news_detail_share")}
                                </button>
                            </div>

                            {/* Decorative accent bar */}
                            <div className="w-16 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full mb-6" />
                        </motion.div>

                        {/* Loading state */}
                        {loading && (
                            <div className="text-muted-foreground text-center py-8">Loading...</div>
                        )}

                        {/* Article body */}
                        {!loading && (
                            <motion.article variants={fadeUpVariants}
                                className="relative pl-8 border-l-2 border-primary/20"
                            >
                                <div className="absolute left-0 top-0 w-2 h-2 rounded-full bg-primary -translate-x-[5px]" />
                                {body.split("\n\n").map((paragraph, i) => (
                                    <p key={i} className="text-lg text-muted-foreground leading-relaxed mb-6 last:mb-0">
                                        {i === 0 && (
                                            <span className="text-foreground font-semibold">
                                                {paragraph.split(" ").slice(0, 3).join(" ")}{" "}
                                            </span>
                                        )}
                                        {i === 0 ? paragraph.split(" ").slice(3).join(" ") : paragraph}
                                    </p>
                                ))}
                            </motion.article>
                        )}

                        {/* CTA to admissions */}
                        <motion.div variants={fadeUpVariants}
                            className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent border border-primary/20 flex items-center gap-4"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Newspaper className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <p className="font-display font-bold text-foreground">{get("admissions_title")}</p>
                                <p className="text-sm text-muted-foreground">{get("admissions_desc")}</p>
                            </div>
                            <Link to="/admissions" className="ml-auto text-primary hover:underline font-medium text-sm whitespace-nowrap">
                                {get("admissions_breadcrumb")} →
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </PageSkeleton>
    );
};

export default NewsDetail;
