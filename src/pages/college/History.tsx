import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    History as HistoryIcon,
    BookOpen,
    Microscope,
    Globe,
    Cpu,
    Rocket,
    ArrowRight,
    FileText,
    Image as ImageIcon,
    Award,
    ChevronDown,
    School,
    ArrowLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";

const historyMilestonesSummary = [
    { year: "1997", icon: School, title: "college_history_m1_title", desc: "college_history_m1_desc" },
    { year: "2005", icon: Microscope, title: "college_history_m2_title", desc: "college_history_m2_desc" },
    { year: "2012", icon: Globe, title: "college_history_m3_title", desc: "college_history_m3_desc" },
    { year: "2024", icon: Rocket, title: "college_history_m4_title", desc: "college_history_m4_desc" },
];

const milestonesDetail = [
    {
        id: "1997",
        year: "1997",
        title: "college_history_m1_title",
        desc: "college_history_m1_desc",
        image: "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=800",
        icon: HistoryIcon,
        linkText: "college_history_original_charter"
    },
    {
        id: "2005",
        year: "2005",
        title: "college_history_m2_title",
        desc: "college_history_m2_desc",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800",
        icon: Award,
        linkText: "college_history_blueprint"
    },
    {
        id: "2012",
        year: "2012",
        title: "college_history_m3_title",
        desc: "college_history_m3_desc",
        image: "https://images.unsplash.com/photo-1523050335102-c6744729ea24?auto=format&fit=crop&q=80&w=800",
        icon: Globe,
        linkText: "college_history_tech_pioneers"
    },
    {
        id: "2024",
        year: "2024",
        title: "college_history_m4_title",
        desc: "college_history_m4_desc",
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
        icon: Rocket,
        linkText: "college_history_vision_2050"
    },
];

const archiveCards = [
    {
        year: "1997",
        title: "The Founding Ledger",
        desc: "Handwritten records of the first student enrollment and faculty board.",
        image: "https://images.unsplash.com/photo-1585771724684-252702b6442e?auto=format&fit=crop&q=80&w=400",
    },
    {
        year: "2005",
        title: "Campus Aerial Survey",
        desc: "Original land expansion photograph showing the development of our modern labs.",
        image: "https://images.unsplash.com/photo-1493397212122-2b85edf36e52?auto=format&fit=crop&q=80&w=400",
    },
    {
        year: "2012",
        title: "Excellence Commemoration",
        desc: "Celebrating our first international research accreditation milestone.",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&q=80&w=400",
    },
];

const CollegeHistory = () => {
    const { get } = useCopy();

    const scrollToId = (id: string) => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <PageSkeleton
            title="college_history_title"
            description="college_history_desc"
            breadcrumbs={[
                { label: get("college_breadcrumb"), href: "/college/about" },
                { label: get("college_history_breadcrumb") },
            ]}
        >
            <div className="relative">
                {/* Hero Overlap Section */}
                <div className="max-w-4xl mx-auto text-center -mt-16 mb-24 relative z-20">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold tracking-[0.2em] uppercase text-xs mb-6"
                    >
                        {get("college_history_hero_badge")}
                    </motion.div>
                    <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground mb-8 text-balance">
                        {get("college_history_hero_title")}
                    </h2>
                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto italic leading-relaxed">
                        {get("college_about_desc")}
                    </p>
                </div>

                {/* Horizontal Summary (Element from Photo) */}
                <section className="relative py-24 mb-32 bg-primary/5 rounded-[3rem] overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                            <div>
                                <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">
                                    {get("college_history_subtitle")}
                                </h3>
                                <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                                    {get("college_history_title")}
                                </h2>
                            </div>
                            <div className="flex gap-3">
                                <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
                                    <ArrowLeft className="w-5 h-5" />
                                </Button>
                                <Button variant="outline" size="icon" className="rounded-full w-12 h-12 bg-white shadow-lg">
                                    <ArrowRight className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-12">
                            <div className="hidden lg:block absolute top-[22px] left-0 w-full h-[1px] bg-border -z-10" />
                            {historyMilestonesSummary.map((m, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="group"
                                >
                                    <div className="w-3 h-3 bg-primary rounded-full mb-10 ring-4 ring-white dark:ring-slate-900 hidden lg:block group-hover:scale-125 transition-transform" />
                                    <div className={`shadow-xl p-8 rounded-[2rem] h-full flex flex-col items-start text-left border border-border/50 group-hover:border-primary/30 transition-all duration-500 bg-white dark:bg-slate-800 hover:-translate-y-1`}>
                                        <span className="text-5xl font-black text-slate-100 dark:text-slate-700/50 mb-4 block group-hover:text-primary/20 transition-colors">
                                            {m.year}
                                        </span>
                                        <div className="w-12 h-12 rounded-full bg-white dark:bg-slate-700 flex items-center justify-center mb-6 text-primary shadow-sm group-hover:shadow-glow-sm transition-all duration-300">
                                            <m.icon className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-xl font-bold text-foreground mb-3">{get(m.title) || m.year}</h4>
                                        <p className="text-muted-foreground text-sm leading-relaxed">
                                            {get(m.desc)}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Vertical Detailed Timeline (Redesign Requested) */}
                <div className="container mx-auto px-4 lg:px-6 flex gap-12 pt-20">
                    <aside className="hidden xl:block w-32 flex-shrink-0">
                        <div className="sticky top-40 flex flex-col gap-6 border-l-2 border-primary/5 pl-6">
                            {milestonesDetail.map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => scrollToId(m.id)}
                                    className="text-xs font-bold tracking-widest uppercase text-muted-foreground hover:text-primary transition-all text-left"
                                >
                                    {m.year}s
                                </button>
                            ))}
                        </div>
                    </aside>

                    <div className="flex-1 relative">
                        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent hidden md:block" />

                        <div className="space-y-40">
                            {milestonesDetail.map((m, i) => (
                                <motion.div
                                    key={m.id}
                                    id={m.id}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ ...viewportSettings, margin: "-100px" }}
                                    variants={fadeUpVariants}
                                    className="relative"
                                >
                                    {/* Year Marker */}
                                    <div className="flex flex-col items-center mb-16 relative z-10">
                                        <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-900 shadow-xl border-2 border-primary/20 flex items-center justify-center ring-8 ring-primary/5">
                                            <span className="text-xl font-bold text-primary">{m.year}</span>
                                        </div>
                                    </div>

                                    {/* Content Grid */}
                                    <div className={`grid md:grid-cols-2 gap-8 lg:gap-16 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                        <div className={`space-y-6 ${i % 2 === 1 ? 'md:order-2' : ''}`}>
                                            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-8 lg:p-10 rounded-[2.5rem] border border-border/50 shadow-2xl shadow-primary/5">
                                                <h3 className="text-3xl font-display font-bold text-foreground mb-4">
                                                    {get(m.title)}
                                                </h3>
                                                <p className="text-muted-foreground leading-relaxed mb-8 text-lg">
                                                    {get(m.desc)}
                                                </p>
                                                <div className="flex items-center gap-3 text-primary font-bold text-sm uppercase tracking-wider group cursor-pointer">
                                                    <m.icon className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                                                    <span className="border-b-2 border-transparent group-hover:border-primary transition-all">
                                                        {get(m.linkText)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                                            <div className="relative group overflow-hidden rounded-[2.5rem] aspect-[4/3] shadow-2xl">
                                                <img
                                                    src={m.image}
                                                    alt={m.year}
                                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Digital Archive Section */}
                        <section className="mt-64 pt-32 border-t border-border/50 pb-20">
                            <motion.div
                                initial="hidden"
                                whileInView="visible"
                                viewport={viewportSettings}
                                variants={staggerContainer}
                            >
                                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                                    <motion.div variants={fadeUpVariants}>
                                        <h2 className="text-4xl font-display font-bold text-foreground">
                                            {get("college_history_archive_title")}
                                        </h2>
                                        <p className="text-muted-foreground mt-3 italic text-lg">
                                            {get("college_history_archive_subtitle")}
                                        </p>
                                    </motion.div>
                                    <motion.div variants={fadeUpVariants}>
                                        <Button variant="link" className="text-primary font-bold group gap-2 h-auto p-0">
                                            {get("college_history_view_all")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Button>
                                    </motion.div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {archiveCards.map((card, i) => (
                                        <motion.div
                                            key={i}
                                            variants={fadeUpVariants}
                                            whileHover={{ y: -10 }}
                                            className="group relative h-[450px] rounded-[2.5rem] overflow-hidden cursor-pointer shadow-xl"
                                        >
                                            <img
                                                src={card.image}
                                                alt={card.title}
                                                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent p-8 flex flex-col justify-end">
                                                <span className="text-xs font-bold tracking-[0.2em] text-primary mb-2 uppercase">
                                                    {card.year}
                                                </span>
                                                <h4 className="text-2xl font-display font-bold text-foreground mb-2">
                                                    {card.title}
                                                </h4>
                                                <p className="text-sm text-muted-foreground opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                                    {card.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        </section>
                    </div>
                </div>
            </div>
        </PageSkeleton>
    );
};

export default CollegeHistory;
