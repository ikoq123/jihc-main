import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import {
    GraduationCap,
    BookOpen,
    Send,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Download,
    Search,
    FileText,
    Users,
    ChevronDown,
    Zap,
    Rocket,
    Globe
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const AdmissionsIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();

    const roadmap = [
        { title: "Research", icon: Search, desc: "Explore our specialties and career paths." },
        { title: "Prepare", icon: FileText, desc: "Gather required documents and transcripts." },
        { title: "Apply", icon: Send, desc: "Submit your application online via the portal." },
        { title: "Interview", icon: Users, desc: "Meet our faculty for a personal interview." }
    ];

    const categories = [
        {
            title: language === 'ru' ? "Абитуриенты" : "Prospective Students",
            badge: "2026 Intake",
            icon: GraduationCap,
            color: "blue",
            requirements: ["Secondary Certificate", "ID Card", "6 Photos", "Medical Forms"]
        },
        {
            title: language === 'ru' ? "Перевод" : "Transfer Students",
            badge: "Mid-Year",
            icon: Rocket,
            color: "purple",
            requirements: ["Academic Transcript", "Syllabus Copy", "Transfer Certificate"]
        },
        {
            title: language === 'ru' ? "Иностранные" : "International",
            badge: "All Regions",
            icon: Globe,
            color: "emerald",
            requirements: ["Passport", "Equivalency Certificate", "Language Level"]
        }
    ];

    return (
        <PageSkeleton
            title="admissions_title"
            description="admissions_desc"
            breadcrumbs={[{ label: get("admissions_breadcrumb") }]}
        >
            <div className="space-y-32 -mt-8">
                {/* Hero / CTA Banner */}
                <section className="relative p-12 lg:p-24 rounded-[4rem] bg-slate-900 overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop')] opacity-20 scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent" />

                    <div className="relative z-10 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-blue-300 text-xs font-black uppercase tracking-widest mb-8 border border-white/10">
                            <Zap className="w-4 h-4" />
                            {language === 'ru' ? 'Прием открыт' : 'Admissions 2026 Now Open'}
                        </div>
                        <h2 className="text-4xl md:text-7xl font-black text-white leading-tight mb-8">
                            Your Journey to <br /> <span className="text-primary">Mastery</span> Starts Here
                        </h2>
                        <p className="text-slate-300 text-xl font-light mb-12">
                            Join a community of innovators. Our admissions process is designed to find your potential and help you grow.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button className="h-16 px-10 rounded-[2rem] bg-primary text-white font-black text-lg hover:scale-105 transition-all shadow-xl shadow-primary/20">
                                Apply Online
                            </button>
                            <button className="h-16 px-10 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-lg hover:bg-white/20 transition-all">
                                Request Info
                            </button>
                        </div>
                    </div>
                </section>

                {/* The Roadmap */}
                <section>
                    <div className="text-center mb-20">
                        <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">The Process</span>
                        <h2 className="text-4xl font-black mt-4">Roadmap to Enrollment</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                        {roadmap.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative flex flex-col items-center text-center group"
                            >
                                <div className="w-24 h-24 rounded-3xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-6">
                                    <step.icon className="w-10 h-10" />
                                </div>
                                <div className="absolute top-12 left-1/2 w-full h-px bg-slate-100 dark:bg-white/5 -z-10 hidden lg:block" />
                                <h3 className="text-2xl font-black mb-3">{step.title}</h3>
                                <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                                <div className="mt-6 w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-xs font-black">
                                    0{i + 1}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Categories Grid */}
                <section className="bg-slate-50 dark:bg-white/5 rounded-[4rem] p-12 lg:p-24">
                    <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
                        <div>
                            <h2 className="text-4xl font-black mb-4">Choose Your Track</h2>
                            <p className="text-muted-foreground text-lg max-w-xl">We offer different application paths depending on your academic background and goals.</p>
                        </div>
                        <Link to="/admissions/requirements" className="flex items-center gap-2 font-black text-primary text-sm uppercase tracking-widest group">
                            Full Requirements
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {categories.map((cat, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10 }}
                                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 rounded-[3rem] p-10 shadow-xl group"
                            >
                                <div className={`w-16 h-16 rounded-2xl bg-${cat.color}-500/10 text-${cat.color}-500 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all`}>
                                    <cat.icon className="w-8 h-8" />
                                </div>
                                <span className="text-[10px] font-black uppercase text-primary tracking-widest mb-2 block">{cat.badge}</span>
                                <h3 className="text-3xl font-black mb-6">{cat.title}</h3>
                                <ul className="space-y-4 mb-10">
                                    {cat.requirements.map((req, j) => (
                                        <li key={j} className="flex items-center gap-3 text-muted-foreground font-medium">
                                            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                                            {req}
                                        </li>
                                    ))}
                                </ul>
                                <button className="w-full py-4 rounded-2xl border-2 border-slate-100 dark:border-white/5 font-bold hover:border-primary hover:text-primary transition-all">
                                    Select Track
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Handbook CTA */}
                <section className="pb-32">
                    <div className="p-12 md:p-24 rounded-[4rem] bg-primary text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[150px] rounded-full -mr-48 -mt-48" />
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10">
                            <div className="max-w-xl space-y-6">
                                <h2 className="text-4xl md:text-5xl font-black">Admissions Handbook</h2>
                                <p className="text-blue-100 text-lg leading-relaxed">
                                    Download our comprehensive guide for detailed information on selection criteria, portfolio requirements, and dates.
                                </p>
                            </div>
                            <button className="px-12 py-6 bg-white text-primary rounded-[2.5rem] font-black text-xl hover:scale-105 transition-transform shadow-2xl flex items-center gap-4">
                                <Download className="w-7 h-7" />
                                Download PDF
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default AdmissionsIndex;
