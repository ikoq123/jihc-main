import { useParams, Link } from "react-router-dom";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { InfrastructureData } from "@/lib/googleSheetsCMS";
import { CheckCircle, ArrowLeft, Monitor, Wifi, Users, Zap } from "lucide-react";

/* icons for the numbered feature list */
const featureIcons = [Monitor, Zap, Wifi, Users];

const InfrastructureDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: facilities, loading } = useGoogleSheetsData<InfrastructureData>({ sheetName: "Infrastructure" });

    // Find facility by id
    const facility = facilities.find(f => String(f.id) === id);

    const name = facility ? pickLocalized(facility, "name", language, get("infrastructure_title")) : get("infrastructure_title");
    const desc = facility ? pickLocalized(facility, "description", language, "Detailed information about this facility will be available soon.") : "Detailed information about this facility will be available soon.";

    // Parse comma-separated features
    const featuresStr = facility?.features || "";
    const features = featuresStr ? String(featuresStr).split(",").map(f => f.trim()).filter(Boolean) : [];

    const titleObj = { en: name, ru: name, kk: name };
    const descObj = { en: desc, ru: desc, kk: desc };

    return (
        <PageSkeleton
            title={titleObj}
            description={descObj}
            breadcrumbs={[
                { label: get("infra_breadcrumb"), href: "/infrastructure" },
                { label: name },
            ]}
        >
            {/* Back link */}
            <section className="py-6 bg-muted/30 border-b border-border/50">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <Link to="/infrastructure" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1.5">
                        <ArrowLeft className="w-4 h-4" />
                        {get("infrastructure_detail_all")}
                    </Link>
                </div>
            </section>

            {/* Description with gradient header */}
            <section className="py-12 md:py-20 bg-background">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    {loading && (
                        <div className="text-muted-foreground text-center py-8">Loading...</div>
                    )}

                    {!loading && (
                        <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                            {/* Description card with gradient overlay */}
                            <motion.div variants={fadeUpVariants}
                                className="relative p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 via-primary/5 to-transparent border border-purple-500/20 mb-12 overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-60 h-60 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
                                <p className="text-lg text-muted-foreground leading-relaxed relative z-10">{desc}</p>
                            </motion.div>

                            {/* Features as numbered list */}
                            {features.length > 0 && (
                                <>
                                    <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-8">
                                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                                            <CheckCircle className="w-5 h-5 text-purple-500" />
                                        </div>
                                        <h2 className="text-2xl font-display font-bold text-foreground">{get("infrastructure_detail_features")}</h2>
                                    </motion.div>

                                    <div className="space-y-4">
                                        {features.map((f, i) => {
                                            const FeatureIcon = featureIcons[i % featureIcons.length];
                                            return (
                                                <motion.div key={i} variants={fadeUpVariants}
                                                    className="flex items-center gap-5 p-5 rounded-2xl border border-border/50 bg-card hover:border-purple-500/30 hover:bg-purple-500/5 transition-all group"
                                                >
                                                    {/* Number badge */}
                                                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-primary flex items-center justify-center text-white font-display font-bold text-lg flex-shrink-0 shadow-md shadow-purple-500/20">
                                                        {String(i + 1).padStart(2, "0")}
                                                    </div>
                                                    <div className="flex-1">
                                                        <span className="text-foreground font-medium group-hover:text-purple-600 transition-colors">{f}</span>
                                                    </div>
                                                    <FeatureIcon className="w-5 h-5 text-muted-foreground group-hover:text-purple-500 transition-colors flex-shrink-0" />
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </>
                            )}
                        </motion.div>
                    )}
                </div>
            </section>
        </PageSkeleton>
    );
};

export default InfrastructureDetail;
