import { useParams, Link } from "react-router-dom";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { EventData } from "@/lib/googleSheetsCMS";
import { CalendarDays, MapPin, Clock, ArrowLeft, Share2 } from "lucide-react";

const CalendarDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: events, loading } = useGoogleSheetsData<EventData>({ sheetName: "Events" });

    // Find the event by id
    const event = events.find(e => String(e.id) === id);

    const title = event ? pickLocalized(event, "title", language, get("calendar_title")) : get("calendar_title");
    const desc = event ? pickLocalized(event, "description", language, "Event details coming soon.") : "Event details coming soon.";
    const location = event?.location || "";
    const dateStart = event?.date_start || "";

    const formattedDate = dateStart ? new Date(dateStart) : null;
    const monthShort = formattedDate?.toLocaleDateString("en-US", { month: "short" }) || "";
    const dayNum = formattedDate?.getDate() || "";

    // Try to extract time from date_start or date_end
    const timeStr = dateStart && event?.date_end
        ? `${new Date(dateStart).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })} – ${new Date(event.date_end).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}`
        : "";

    const titleObj = { en: title, ru: title, kk: title };
    const descObj = { en: desc, ru: desc, kk: desc };

    return (
        <PageSkeleton
            title={titleObj}
            description={descObj}
            breadcrumbs={[
                { label: get("calendar_breadcrumb"), href: "/calendar" },
                { label: title },
            ]}
        >
            {/* Event Detail with large date badge */}
            <section className="py-12 md:py-20 bg-background">
                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                        {/* Back link */}
                        <motion.div variants={fadeUpVariants} className="mb-8">
                            <Link to="/calendar" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1.5">
                                <ArrowLeft className="w-4 h-4" />
                                {get("calendar_detail_all")}
                            </Link>
                        </motion.div>

                        {/* Loading state */}
                        {loading && (
                            <div className="text-muted-foreground text-center py-8">Loading...</div>
                        )}

                        {!loading && (
                            <div className="flex flex-col md:flex-row gap-8">
                                {/* Large date badge */}
                                {formattedDate && (
                                    <motion.div variants={fadeUpVariants} className="flex-shrink-0">
                                        <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex flex-col items-center justify-center text-white shadow-xl shadow-primary/30">
                                            <span className="text-sm font-medium uppercase tracking-wider opacity-80">{monthShort}</span>
                                            <span className="text-4xl font-display font-bold leading-none">{dayNum}</span>
                                        </div>
                                    </motion.div>
                                )}

                                {/* Event details */}
                                <div className="flex-1 space-y-6">
                                    {/* Meta info pills */}
                                    <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-3">
                                        {[
                                            { icon: CalendarDays, label: get("calendar_detail_date"), value: formattedDate?.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" }) || "" },
                                            ...(timeStr ? [{ icon: Clock, label: get("calendar_detail_time"), value: timeStr }] : []),
                                            ...(location ? [{ icon: MapPin, label: get("calendar_detail_location"), value: location }] : []),
                                        ].filter(item => item.value).map((item, i) => (
                                            <div key={i} className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-muted/50 border border-border/50">
                                                <item.icon className="w-4 h-4 text-primary" />
                                                <span className="text-sm">
                                                    <span className="text-muted-foreground">{item.label}: </span>
                                                    <span className="font-medium text-foreground">{item.value}</span>
                                                </span>
                                            </div>
                                        ))}
                                    </motion.div>

                                    {/* Description */}
                                    <motion.div variants={fadeUpVariants}
                                        className="p-6 rounded-2xl border border-border/50 bg-card"
                                    >
                                        <p className="text-lg text-muted-foreground leading-relaxed">{desc}</p>
                                    </motion.div>

                                    {/* Share button */}
                                    <motion.div variants={fadeUpVariants}>
                                        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all border border-border/50">
                                            <Share2 className="w-4 h-4" />
                                            {get("news_detail_share")}
                                        </button>
                                    </motion.div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            </section>
        </PageSkeleton>
    );
};

export default CalendarDetail;
