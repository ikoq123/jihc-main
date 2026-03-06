import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    Quote,
    ArrowRight,
    Link as LinkIcon,
    Shield,
    UserCheck,
    ExternalLink,
    ChevronRight,
    Search,
    BookOpen,
    FileText,
    Settings,
    LayoutGrid
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const trustees = [
    { name: "Julian Vane", role: "Chair of the Board", bio: "Global Technology CEO", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
    { name: "Sarah Jenkins", role: "Vice Chair", bio: "Civic Philanthropist", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
    { name: "Dr. Aris Thorne", role: "Trustee", bio: "Professor Emeritus", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Marcus Zhou", role: "Trustee", bio: "Sustainability Architect", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" },
    { name: "Linda Wu", role: "Trustee", bio: "Financial Strategist", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400" },
];

const cabinet = [
    {
        name: "Dr. David Chen",
        role: "Provost",
        bio: "Overseeing academic affairs, faculty development, and international research initiatives.",
        img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
    },
    {
        name: "Amara Okafor",
        role: "CFO",
        bio: "Managing the university's multi-billion dollar endowment and ensuring sustainable growth.",
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
    },
    {
        name: "Robert Sterling",
        role: "Dean of Students",
        bio: "Championing student welfare, campus inclusivity, and the holistic development of our student body.",
        img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=600"
    },
];

const CollegeLeadership = () => {
    const { get } = useCopy();

    return (
        <PageSkeleton
            title="college_leadership_title"
            description="college_leadership_desc"
            breadcrumbs={[
                { label: get("college_breadcrumb"), href: "/college/about" },
                { label: get("college_leadership_breadcrumb") },
            ]}
        >
            <div className="relative">
                {/* Hero Overlap Styling */}
                <header className="max-w-7xl mx-auto text-center py-20 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold tracking-[0.2em] uppercase text-xs mb-8"
                    >
                        {get("college_leadership_subtitle")}
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black text-foreground leading-[1.1] mb-8">
                        {get("college_leadership_hero_title")} <br /><span className="text-primary italic">Vision</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground font-light leading-relaxed">
                        {get("college_leadership_hero_subtitle")}
                    </p>
                </header>

                {/* Message from the President */}
                <section className="py-32 px-4 md:px-6 relative overflow-hidden">
                    <div className="absolute -left-20 top-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
                    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                        <div className="lg:col-span-5 relative group">
                            <div className="absolute -inset-4 bg-primary/10 rounded-3xl blur-3xl opacity-50 group-hover:opacity-100 transition duration-1000" />
                            <div className="relative bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-border/50">
                                <div className="aspect-[4/5] overflow-hidden">
                                    <img
                                        src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
                                        alt="President"
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                                    />
                                </div>
                                <div className="p-8 text-center lg:text-left">
                                    <h3 className="text-2xl font-bold text-foreground">{get("college_director_name")}</h3>
                                    <p className="text-primary font-medium">{get("college_director_role")}</p>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-7 flex flex-col gap-8">
                            <Quote className="text-6xl text-primary/30 w-16 h-16" />
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-snug text-foreground">
                                "{get("college_mission_quote")}"
                            </h2>
                            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed font-light italic">
                                <p>{get("college_director_p1")}</p>
                                <p>{get("college_director_p2")}</p>
                            </div>
                            <div className="mt-4 pt-10 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-8">
                                <div className="flex flex-col">
                                    <div className="h-12 w-auto filter dark:invert opacity-60 mb-2 font-display text-2xl font-black italic tracking-tighter text-slate-400">
                                        Signature
                                    </div>
                                    <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground opacity-50">Official Certificate</span>
                                </div>
                                <Link to="/college/about">
                                    <Button className="h-auto py-4 px-8 rounded-full font-bold group gap-2 shadow-xl shadow-primary/20">
                                        {get("college_director_inaugural")} <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Board of Trustees (milestone element style) */}
                <section className="relative py-32 mb-32 bg-primary/5 rounded-[4rem] overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl opacity-50" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="text-center md:text-left mb-20">
                            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">
                                {get("college_leadership_subtitle")}
                            </h3>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                                {get("college_trustees")}
                            </h2>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-12 relative">
                            {/* Horizontal connecting line (element from photo) */}
                            <div className="hidden lg:block absolute top-[44px] left-0 w-full h-[1px] bg-primary/20 -z-10" />

                            {trustees.map((t, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group text-center"
                                >
                                    <div className="mx-auto w-24 h-24 md:w-32 md:h-32 lg:w-40 lg:h-40 rounded-full border-4 border-white dark:border-slate-800 shadow-2xl overflow-hidden mb-6 relative group-hover:scale-105 transition-all duration-500 ring-0 group-hover:ring-8 ring-primary/5">
                                        <img
                                            src={t.img}
                                            alt={t.name}
                                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{t.name}</h4>
                                        <p className="text-primary text-xs font-bold uppercase tracking-wider">{t.role}</p>
                                        <p className="text-muted-foreground text-xs italic">{t.bio}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Executive Cabinet (hover cards) */}
                <section className="py-24 px-4 container mx-auto">
                    <div className="text-center mb-20 max-w-2xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                            {get("college_leadership_cabinet_title")}
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            {get("college_leadership_cabinet_subtitle")}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {cabinet.map((m, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="relative group h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl cursor-pointer border border-border/50"
                            >
                                <img
                                    src={m.img}
                                    alt={m.name}
                                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent p-8 flex flex-col justify-end text-white">
                                    <span className="text-primary font-black text-xs uppercase tracking-[0.2em] mb-2">{m.role}</span>
                                    <h3 className="text-3xl font-display font-bold mb-3">{m.name}</h3>
                                    <div className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 max-h-0 group-hover:max-h-32">
                                        <p className="text-slate-300 text-sm leading-relaxed overflow-hidden">
                                            {m.bio}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Transparency Section */}
                <section className="py-32 px-4 container mx-auto">
                    <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] p-10 md:p-16 border border-border/50 flex flex-col lg:flex-row items-center justify-between gap-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                        <div className="space-y-6 text-center lg:text-left max-w-xl relative z-10">
                            <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center text-primary group-hover:shadow-glow-sm transition-all mx-auto lg:mx-0">
                                <Shield className="w-7 h-7" />
                            </div>
                            <h3 className="text-3xl font-display font-bold text-foreground">
                                {get("college_leadership_transparency_title")}
                            </h3>
                            <p className="text-muted-foreground text-lg italic">
                                {get("college_leadership_transparency_desc")}
                            </p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 relative z-10">
                            <Link to="/documents">
                                <Button className="rounded-full px-10 py-7 text-lg font-bold gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
                                    <ExternalLink className="w-6 h-6" /> {get("college_leadership_portal_btn")}
                                </Button>
                            </Link>
                            <Link to="/documents">
                                <Button variant="outline" className="rounded-full px-10 py-7 text-lg font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 border-2 transition-all">
                                    {get("college_leadership_archive_btn")}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default CollegeLeadership;
