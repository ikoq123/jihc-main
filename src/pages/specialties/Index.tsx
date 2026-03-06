import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { SpecialtyData } from "@/lib/googleSheetsCMS";
import { Link } from "react-router-dom";
import { ShimmerCard } from "@/components/ui/ShimmerCard";
import { useState, useMemo } from "react";

// Mapping Lucide names or department types to Material Symbols
const getMaterialIcon = (specialty: SpecialtyData) => {
    const icon = specialty.icon?.toLowerCase();
    if (icon === 'monitor') return 'memory';
    if (icon === 'palette') return 'palette';
    if (icon === 'barchart3' || icon === 'wallet') return 'query_stats';
    if (icon === 'scale') return 'gavel';
    if (icon === 'globe') return 'public';
    return 'school';
};

const SpecialtiesIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: specialties, loading } = useGoogleSheetsData<SpecialtyData>({ sheetName: "Specialties" });
    const [searchQuery, setSearchQuery] = useState("");
    const [activeTab, setActiveTab] = useState("All");

    const filteredSpecialties = useMemo(() => {
        return specialties.filter(s => {
            const name = pickLocalized(s, "name", language, "").toLowerCase();
            const desc = pickLocalized(s, "description", language, "").toLowerCase();
            const matchesSearch = name.includes(searchQuery.toLowerCase()) || desc.includes(searchQuery.toLowerCase());
            const matchesTab = activeTab === "All" || s.department === activeTab;
            return matchesSearch && matchesTab;
        });
    }, [specialties, searchQuery, activeTab, language]);

    const departments = useMemo(() => {
        const deps = Array.from(new Set(specialties.map(s => s.department))).filter(Boolean);
        return ["All", ...deps];
    }, [specialties]);

    return (
        <PageSkeleton
            title={{
                en: "Programs & Specialties",
                ru: "Программы и специальности",
                kk: "Бағдарламалар мен мамандықтар"
            }}
            description={{
                en: "Explore our academic programs and find the right path for your career.",
                ru: "Изучите наши академические программы и найдите подходящий путь для вашей карьеры.",
                kk: "Біздің академиялық бағдарламаларымызды зерттеп, мансабыңыз үшін дұрыс жолды табыңыз."
            }}
            breadcrumbs={[{ label: get("specialties_breadcrumb") }]}
        >
            <div className="relative">
                {/* Ambient Background Shapes */}
                <div className="ambient-glow top-[-100px] left-[-100px] opacity-20"></div>
                <div className="ambient-glow top-[20%] right-[-200px] w-[800px] h-[800px] opacity-10"></div>

                <div className="relative z-10">
                    {/* Filters & Search */}
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 mb-12">
                        {/* Tabs */}
                        <div className="bg-white dark:bg-slate-800 p-1.5 rounded-full shadow-sm border border-slate-100 dark:border-slate-700 inline-flex overflow-x-auto max-w-full scrollbar-hide">
                            {departments.map(dep => (
                                <button
                                    key={dep}
                                    onClick={() => setActiveTab(dep)}
                                    className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${activeTab === dep
                                        ? "bg-primary text-white shadow-md shadow-primary/20"
                                        : "text-slate-500 dark:text-slate-400 hover:text-primary hover:bg-primary/5"
                                        }`}
                                >
                                    {dep === "All" ? (language === 'ru' ? 'Все' : language === 'kk' ? 'Барлығы' : 'All') : dep}
                                </button>
                            ))}
                        </div>
                        {/* Search Input */}
                        <div className="relative w-full lg:w-96 group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="block w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full text-sm placeholder-slate-400 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
                                placeholder={language === 'ru' ? 'Поиск программ...' : language === 'kk' ? 'Бағдарламаларды іздеу...' : 'Search programs...'}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            <ShimmerCard variant="default" count={8} />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredSpecialties.length > 0 ? (
                                    filteredSpecialties.map((s, idx) => (
                                        <motion.div
                                            key={s.id}
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                                        >
                                            <Link to={`/specialties/${s.id}`} className="glass-card-design group flex flex-col p-6 rounded-xl h-full relative overflow-hidden">
                                                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <span className="material-symbols-outlined text-primary -rotate-45">arrow_forward</span>
                                                </div>
                                                <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                                    <span className="material-symbols-outlined text-3xl">{getMaterialIcon(s)}</span>
                                                </div>
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                                    {pickLocalized(s, "name", language, "")}
                                                </h3>
                                                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-grow line-clamp-3">
                                                    {pickLocalized(s, "description", language, "")}
                                                </p>
                                                <div className="pt-4 mt-auto border-t border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-slate-400">
                                                    <span className="flex items-center gap-1">
                                                        <span className="material-symbols-outlined text-sm">label</span>
                                                        {s.code}
                                                    </span>
                                                    <span className="group-hover:text-primary transition-colors flex items-center gap-1">
                                                        {language === 'ru' ? 'Подробнее' : language === 'kk' ? 'Толығырақ' : 'Explore'}
                                                        <span className="material-symbols-outlined text-xs">chevron_right</span>
                                                    </span>
                                                </div>
                                            </Link>
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="col-span-full py-12 text-center text-slate-500">
                                        {language === 'ru' ? 'Ничего не найдено' : 'No programs found'}
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* Featured Program Banner */}
                    {!loading && specialties.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mt-20"
                        >
                            <div className="relative overflow-hidden rounded-2xl bg-slate-900 text-white shadow-2xl">
                                <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050335392-93851179ae2c?q=80&w=2070&auto=format&fit=crop')" }}></div>
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between p-10 md:p-16 gap-10">
                                    <div className="max-w-xl">
                                        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold tracking-wide uppercase mb-4 border border-blue-500/30">
                                            {language === 'ru' ? 'Этой осенью' : 'New this Fall'}
                                        </span>
                                        <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">Data Science & AI Leadership</h2>
                                        <p className="text-slate-300 text-lg mb-8 font-light">
                                            {language === 'ru'
                                                ? 'Наша новейшая междисциплинарная программа преодолевает разрыв между техническими знаниями и стратегическими решениями.'
                                                : 'Our newest interdisciplinary program bridges the gap between technical expertise and strategic decision-making.'}
                                        </p>
                                        <div className="flex flex-wrap gap-4">
                                            <Link to="/admissions" className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-full transition-all shadow-lg shadow-primary/25 inline-block">
                                                {language === 'ru' ? 'Программа обучения' : 'View Syllabus'}
                                            </Link>
                                            <Link to="/college/leadership" className="bg-transparent hover:bg-white/10 text-white border border-white/30 font-medium py-3 px-8 rounded-full transition-all inline-block">
                                                {language === 'ru' ? 'Преподаватели' : 'Meet Faculty'}
                                            </Link>
                                        </div>
                                    </div>
                                    <div className="hidden md:block">
                                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-xl w-64 rotate-3 transform hover:rotate-0 transition-transform duration-500 shadow-xl">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white">
                                                    <span className="material-symbols-outlined text-xl">auto_graph</span>
                                                </div>
                                                <div>
                                                    <div className="h-2 w-20 bg-white/40 rounded mb-1"></div>
                                                    <div className="h-2 w-12 bg-white/20 rounded"></div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="h-2 w-full bg-white/10 rounded"></div>
                                                <div className="h-2 w-full bg-white/10 rounded"></div>
                                                <div className="h-2 w-4/5 bg-white/10 rounded"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* CTA Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-24 text-center"
                    >
                        <p className="text-slate-500 font-medium mb-4">{language === 'ru' ? 'Все еще выбираете специальность?' : 'Still deciding on your major?'}</p>
                        <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white dark:bg-slate-900 p-2 pr-2 sm:pr-8 rounded-full shadow-xl border border-slate-100 dark:border-slate-800">
                            <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary ml-2">
                                <span className="material-symbols-outlined">download</span>
                            </div>
                            <div className="text-left px-2">
                                <h4 className="text-slate-900 dark:text-white font-bold text-sm">
                                    {language === 'ru' ? 'Скачать проспект 2024' : 'Download 2024 Prospectus'}
                                </h4>
                                <p className="text-slate-500 text-xs">
                                    {language === 'ru' ? 'Получите подробный гид по всем программам' : 'Get a detailed guide to all 120+ programs'}
                                </p>
                            </div>
                            <Link to="/documents" className="w-full sm:w-auto mt-2 sm:mt-0 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-2.5 px-6 rounded-full transition-colors inline-block text-center">
                                {language === 'ru' ? 'Скачать PDF' : 'Download PDF'}
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </PageSkeleton>
    );
};

export default SpecialtiesIndex;
