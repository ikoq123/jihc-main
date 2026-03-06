import { useParams, Link } from "react-router-dom";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { SpecialtyData } from "@/lib/googleSheetsCMS";
import { Clock, GraduationCap, Briefcase, BookOpen, CheckCircle, ArrowRight, Hash, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

const SpecialtyDetail = () => {
    const { id } = useParams<{ id: string }>();
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: specialties, loading } = useGoogleSheetsData<SpecialtyData>({ sheetName: "Specialties" });

    // Find the specialty by id (matches the `id` column in Google Sheets)
    const spec = specialties.find(s => String(s.id) === id);

    // Resolve localized fields
    const name = spec ? pickLocalized(spec, "name", language, get("specialty_breadcrumb")) : get("specialty_breadcrumb");
    const desc = spec ? pickLocalized(spec, "description", language, "") : "";
    const qualification = spec ? pickLocalized(spec, "qualification", language, "") : "";
    const duration = spec?.duration || "2–4 years";
    const code = spec?.code || "—";

    // Parse comma-separated career field into an array
    const careerStr = spec ? pickLocalized(spec, "career", language, "") : "";
    const careers = careerStr ? careerStr.split(",").map(c => c.trim()).filter(Boolean) : [];

    // Parse subjects if available (comma-separated in a `subjects_en/ru/kk` column)
    const subjectsStr = spec ? pickLocalized(spec, "subjects", language, "") : "";
    const subjects = subjectsStr ? subjectsStr.split(",").map(s => s.trim()).filter(Boolean) : [];

    const titleObj = { en: name, ru: name, kk: name };
    const descObj = { en: desc, ru: desc, kk: desc };

    return (
        <PageSkeleton
            title={titleObj}
            description={descObj}
            breadcrumbs={[
                { label: get("specialty_breadcrumb"), href: "/specialties" },
                { label: name },
            ]}
        >
            {/* Back link + program info strip */}
            <section className="py-6 bg-muted/30 border-b border-border/50">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <Link to="/specialties" className="text-primary text-sm font-medium hover:underline inline-flex items-center gap-1 mb-4">
                        {get("specialty_all_programs")}
                    </Link>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                        {[
                            { icon: Clock, label: get("specialty_duration"), value: duration },
                            { icon: GraduationCap, label: get("specialty_qualification"), value: qualification },
                            { icon: Hash, label: get("specialty_code"), value: code },
                        ].map((item, i) => (
                            <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border/50 shadow-sm"
                            >
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <item.icon className="w-5 h-5 text-primary" />
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground">{item.label}</div>
                                    <div className="font-bold text-foreground text-sm">{item.value}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Description */}
            <section className="py-12 md:py-16 bg-background">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="grid lg:grid-cols-3 gap-10">
                        {/* Main content — 2 cols */}
                        <div className="lg:col-span-2 space-y-12">
                            {/* Curriculum */}
                            {subjects.length > 0 && (
                                <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                                    <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                                            <BookOpen className="w-5 h-5 text-emerald-600" />
                                        </div>
                                        <h2 className="text-2xl font-display font-bold text-foreground">{get("specialty_curriculum")}</h2>
                                    </motion.div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {subjects.map((s, i) => (
                                            <motion.div key={i} variants={fadeUpVariants}
                                                className="flex items-center gap-3 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 transition-colors"
                                            >
                                                <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                                                <span className="text-foreground text-sm">{s}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Careers */}
                            {careers.length > 0 && (
                                <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                                    <motion.div variants={fadeUpVariants} className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                                            <Briefcase className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <h2 className="text-2xl font-display font-bold text-foreground">{get("specialty_careers")}</h2>
                                    </motion.div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {careers.map((c, i) => (
                                            <motion.div key={i} variants={fadeUpVariants}
                                                className="flex items-center gap-3 p-4 rounded-xl border border-blue-500/20 bg-blue-500/5 hover:bg-blue-500/10 transition-colors"
                                            >
                                                <ArrowRight className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                                <span className="text-foreground text-sm">{c}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </motion.div>
                            )}

                            {/* Loading / empty state */}
                            {loading && (
                                <div className="text-muted-foreground text-center py-8">Loading...</div>
                            )}
                            {!loading && !spec && (
                                <div className="text-muted-foreground text-center py-8">
                                    {desc || "Program details will be available soon."}
                                </div>
                            )}
                        </div>

                        {/* Sidebar CTA */}
                        <div className="lg:col-span-1">
                            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={viewportSettings}
                                className="sticky top-28 p-6 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20"
                            >
                                <Layers className="w-8 h-8 text-primary mb-4" />
                                <h3 className="text-lg font-display font-bold text-foreground mb-2">{get("specialty_apply")}</h3>
                                <p className="text-sm text-muted-foreground mb-6">{get("admissions_desc")}</p>
                                <Link to="/admissions">
                                    <Button className="w-full gap-2 shadow-lg shadow-primary/20">
                                        {get("specialty_apply")}
                                        <ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Link>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>
        </PageSkeleton>
    );
};

export default SpecialtyDetail;
