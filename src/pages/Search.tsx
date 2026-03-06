import { useState, useMemo } from "react";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { Search as SearchIcon, ArrowRight, Sparkles, FileText, GraduationCap, Building, Users } from "lucide-react";
import { Link } from "react-router-dom";

/* ── page search index (path + keywords for matching) ── */
const pages = [
    { path: "/college/about", key: "college_about_title", keywords: "about mission vision values", icon: Building },
    { path: "/college/history", key: "college_history_title", keywords: "history timeline milestones", icon: Building },
    { path: "/college/leadership", key: "college_leadership_title", keywords: "leadership team director", icon: Users },
    { path: "/college/accreditation", key: "accreditation_title", keywords: "accreditation license quality", icon: FileText },
    { path: "/college/contacts", key: "college_contacts_title", keywords: "contact phone email address map", icon: Building },
    { path: "/admissions", key: "admissions_title", keywords: "admissions apply enrollment", icon: GraduationCap },
    { path: "/admissions/requirements", key: "admissions_req_title", keywords: "requirements documents", icon: FileText },
    { path: "/admissions/exams", key: "admissions_exams_title", keywords: "exams entrance test", icon: GraduationCap },
    { path: "/admissions/fees", key: "admissions_fees_title", keywords: "tuition fees payment cost", icon: FileText },
    { path: "/admissions/faq", key: "admissions_faq_title", keywords: "faq questions answers admissions", icon: Sparkles },
    { path: "/specialties", key: "specialties_title", keywords: "programs specialties courses", icon: GraduationCap },
    { path: "/infrastructure", key: "infra_title", keywords: "campus infrastructure facilities", icon: Building },
    { path: "/students", key: "students_title", keywords: "students portal resources", icon: Users },
    { path: "/students/schedule", key: "students_schedule_title", keywords: "schedule timetable classes", icon: FileText },
    { path: "/students/library", key: "students_library_title", keywords: "library books digital resources", icon: FileText },
    { path: "/students/clubs", key: "students_clubs_title", keywords: "clubs organizations activities", icon: Users },
    { path: "/parents", key: "parents_title", keywords: "parents safety progress", icon: Users },
    { path: "/employers", key: "employers_title", keywords: "employers partnership recruitment", icon: Building },
    { path: "/alumni", key: "alumni_title", keywords: "alumni graduates network", icon: GraduationCap },
    { path: "/calendar", key: "calendar_title", keywords: "calendar events dates", icon: FileText },
    { path: "/news", key: "news_title", keywords: "news announcements", icon: FileText },
    { path: "/documents", key: "documents_title", keywords: "documents forms download", icon: FileText },
];

/* ── colour accents by category ── */
const getCategoryColor = (path: string) => {
    if (path.startsWith("/college")) return "from-teal-500/20 to-teal-600/5 border-teal-500/30";
    if (path.startsWith("/admissions")) return "from-amber-500/20 to-amber-600/5 border-amber-500/30";
    if (path.startsWith("/students")) return "from-emerald-500/20 to-emerald-600/5 border-emerald-500/30";
    if (path.startsWith("/specialties")) return "from-blue-500/20 to-blue-600/5 border-blue-500/30";
    if (path.startsWith("/infra")) return "from-purple-500/20 to-purple-600/5 border-purple-500/30";
    return "from-primary/20 to-primary/5 border-primary/30";
};

const SiteSearch = () => {
    const { get } = useCopy();
    const [query, setQuery] = useState("");

    const results = useMemo(() => {
        if (!query.trim()) return pages;
        const q = query.toLowerCase();
        return pages.filter(p =>
            get(p.key).toLowerCase().includes(q) ||
            p.keywords.includes(q) ||
            p.path.includes(q)
        );
    }, [query, get]);

    return (
        <PageSkeleton
            title="search_title"
            description="search_desc"
            breadcrumbs={[{ label: get("search_breadcrumb") }]}
        >
            {/* Spotlight Search Section */}
            <section className="py-12 md:py-16 bg-background relative overflow-hidden">
                {/* decorative glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

                <div className="container mx-auto px-4 md:px-6 max-w-3xl relative z-10">
                    {/* glassmorphism search box */}
                    <motion.div
                        initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                        className="relative mb-4"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-transparent blur-xl" />
                        <div className="relative glass rounded-2xl p-1">
                            <div className="relative flex items-center">
                                <SearchIcon className="w-6 h-6 text-primary absolute left-5" />
                                <input
                                    type="text" value={query} onChange={e => setQuery(e.target.value)}
                                    placeholder={get("search_placeholder")}
                                    className="w-full pl-14 pr-6 py-5 rounded-xl bg-transparent text-foreground text-lg focus:outline-none placeholder:text-muted-foreground/60"
                                    autoFocus
                                />
                            </div>
                        </div>
                    </motion.div>

                    <motion.p initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                        className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-primary" />
                        {get("search_hint")}
                    </motion.p>
                </div>
            </section>

            {/* Results Section */}
            <section className="py-8 md:py-12 bg-muted/30">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <div className="flex items-center justify-between mb-6">
                        <span className="text-sm text-muted-foreground font-medium">
                            {results.length} {get("search_results")}
                        </span>
                    </div>

                    {results.length === 0 ? (
                        <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                            className="text-center py-20">
                            <SearchIcon className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                            <p className="text-muted-foreground text-lg">{get("search_no_results")}</p>
                        </motion.div>
                    ) : (
                        <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                            className="space-y-3">
                            {results.map(r => (
                                <motion.div key={r.path} variants={cardVariants}>
                                    <Link to={r.path}
                                        className={`flex items-center gap-4 p-5 rounded-2xl border bg-gradient-to-r ${getCategoryColor(r.path)} backdrop-blur-sm group transition-all duration-300 hover:scale-[1.02] hover:shadow-lg`}
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-background/80 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors">
                                            <r.icon className="w-5 h-5 text-primary" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <span className="font-display font-bold text-foreground group-hover:text-primary transition-colors block truncate">
                                                {get(r.key)}
                                            </span>
                                            <span className="text-xs text-muted-foreground">{r.path}</span>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                    </Link>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </section>
        </PageSkeleton>
    );
};

export default SiteSearch;
