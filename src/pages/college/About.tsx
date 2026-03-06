import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    Quote,
    School,
    Microscope,
    Globe,
    Rocket,
    ArrowLeft,
    ArrowRight,
    Search,
    BadgeCheck,
    History,
    GraduationCap,
    Users
} from "lucide-react";
import { Button } from "@/components/ui/button";

const historyMilestones = [
    { year: "1920", icon: School, title: "college_history_m1_title", desc: "college_history_m1_desc" },
    { year: "1965", icon: Microscope, title: "college_history_m2_title", desc: "college_history_m2_desc" },
    { year: "2000", icon: Globe, title: "college_history_m3_title", desc: "college_history_m3_desc" },
    { year: "2024", icon: Rocket, title: "college_history_m4_title", desc: "college_history_m4_desc" },
];

const leadership = [
    { name: "Dr. James Wilson", role: "University President", desc: "Leading with vision for over a decade in higher education.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
    { name: "Sarah Chen, PhD", role: "Provost", desc: "Spearheading academic excellence and faculty development.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" },
    { name: "Robert Fox", role: "Dean of Students", desc: "Dedicated to enhancing student life and well-being.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Elena Rodriguez", role: "Head of Research", desc: "Pioneering new frontiers in scientific discovery.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400" },
];

const CollegeAbout = () => {
    const { get } = useCopy();

    return (
        <PageSkeleton
            title="college_about_title"
            description="college_about_desc"
            breadcrumbs={[{ label: get("college_breadcrumb") }]}
        >
            <div className="space-y-32 -mt-8">
                {/* Mission Statement */}
                <section className="max-w-5xl mx-auto text-center px-4">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportSettings}
                        variants={fadeUpVariants}
                    >
                        <Quote className="w-16 h-16 text-primary/20 mx-auto mb-8" />
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium leading-tight text-foreground mb-8">
                            "{get("college_mission_quote")}"
                        </h2>
                        <p className="text-muted-foreground font-semibold tracking-wider uppercase text-sm">
                            — {get("college_trustees")}
                        </p>
                    </motion.div>
                </section>

                {/* History Timeline */}
                <section className="relative py-24 bg-primary/5 rounded-[3rem] overflow-hidden">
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
                            {/* Desktop connecting line */}
                            <div className="hidden lg:block absolute top-[22px] left-0 w-full h-[1px] bg-border -z-10" />

                            {historyMilestones.map((m, i) => (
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

                {/* Leadership Grid */}
                <section className="container mx-auto px-4">
                    <div className="text-center mb-20">
                        <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">
                            {get("college_leadership_subtitle")}
                        </h3>
                        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
                            {get("college_leadership_title")}
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {leadership.map((leader, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center text-center group"
                            >
                                <div className="w-52 h-52 rounded-full overflow-hidden mb-8 ring-offset-4 ring-offset-background ring-2 ring-transparent group-hover:ring-primary/40 transition-all duration-500">
                                    <img
                                        src={leader.img}
                                        alt={leader.name}
                                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-110"
                                    />
                                </div>
                                <h4 className="text-2xl font-display font-bold text-foreground mb-1 transition-colors group-hover:text-primary">
                                    {leader.name}
                                </h4>
                                <p className="text-sm font-semibold text-primary/80 mb-4 tracking-wider uppercase">
                                    {leader.role}
                                </p>
                                <p className="text-muted-foreground text-sm max-w-[240px] leading-relaxed">
                                    {leader.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Accreditation Banner */}
                <section className="py-20 border-y border-border bg-white/50 backdrop-blur-sm">
                    <div className="container mx-auto px-4 flex flex-col items-center">
                        <p className="text-muted-foreground text-xs font-bold uppercase tracking-[0.2em] mb-12">
                            Accredited by World-Class Institutions
                        </p>
                        <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-60">
                            {[
                                { icon: BadgeCheck, label: "EDU.Global" },
                                { icon: History, label: "ResearchFirst" },
                                { icon: GraduationCap, label: "IvyLeague" },
                                { icon: Users, label: "Intl.Board" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3 group cursor-default">
                                    <item.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <span className="text-xl font-bold text-muted-foreground group-hover:text-foreground transition-colors">
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Campus Gallery */}
                <section className="container mx-auto px-4 py-12">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <div className="max-w-2xl">
                            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">
                                {get("college_gallery_subtitle")}
                            </h3>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
                                {get("college_gallery_title")}
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                {get("college_gallery_desc")}
                            </p>
                        </div>
                        <Button variant="link" className="text-primary font-bold group gap-2 h-auto p-0 mb-2">
                            View Full Gallery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-[800px] md:h-[600px]">
                        <div className="md:col-span-8 relative rounded-3xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200"
                                alt="Main Campus"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-10">
                                <div>
                                    <p className="text-white/60 text-sm font-medium mb-1">Architecture</p>
                                    <h4 className="text-white text-2xl font-bold">Innovation Quad</h4>
                                </div>
                            </div>
                        </div>
                        <div className="md:col-span-4 relative rounded-3xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1523050335102-c6744729ea24?auto=format&fit=crop&q=80&w=600"
                                alt="Library"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                                <h4 className="text-white text-xl font-bold">Central Library</h4>
                            </div>
                        </div>
                        <div className="md:col-span-4 relative rounded-3xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600"
                                alt="Student Center"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-8">
                                <h4 className="text-white text-xl font-bold">Student Hub</h4>
                            </div>
                        </div>
                        <div className="md:col-span-8 relative rounded-3xl overflow-hidden group">
                            <img
                                src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1200"
                                alt="Campus Life"
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-10">
                                <h4 className="text-white text-2xl font-bold">The Green Commons</h4>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default CollegeAbout;
