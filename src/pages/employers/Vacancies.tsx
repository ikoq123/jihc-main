import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { MapPin, Briefcase, ArrowRight, Search, Filter, Clock, DollarSign, Building2, Star } from "lucide-react";

const vacancies = [
    {
        id: "senior-frontend-developer",
        title: "Senior Frontend Developer",
        company: "NexusTech AI",
        type: "Full-Time",
        location: "Almaty / Remote",
        salary: "800k - 1.2M ₸",
        posted: "2 days ago",
        featured: true,
        logo: "https://images.unsplash.com/photo-1549923746-c50264f39a18?q=80&w=100&auto=format&fit=crop"
    },
    {
        id: "ui-ux-designer-intern",
        title: "UI/UX Designer Intern",
        company: "FinTech Hub",
        type: "Internship",
        location: "Astana",
        salary: "150k - 250k ₸",
        posted: "5 hours ago",
        featured: false,
        logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=100&auto=format&fit=crop"
    },
    {
        id: "backend-engineer-node",
        title: "Backend Engineer (Node.js)",
        company: "Global Systems",
        type: "Contract",
        location: "Remote",
        salary: "600k - 900k ₸",
        posted: "1 week ago",
        featured: false,
        logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=100&auto=format&fit=crop"
    },
    {
        id: "data-analyst",
        title: "Junior Data Analyst",
        company: "AeroData",
        type: "Full-Time",
        location: "Taraz",
        salary: "350k - 500k ₸",
        posted: "3 days ago",
        featured: true,
        logo: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=100&auto=format&fit=crop"
    },
];

const EmployersVacancies = () => {
    const { get } = useCopy();

    return (
        <PageSkeleton
            title="Career Opportunities"
            description="Launch your career with leading industry partners. Explore open roles specifically for JIHC graduates and students."
            breadcrumbs={[
                { label: get("employers_breadcrumb") || "Employers", href: "/employers" },
                { label: get("employers_vacancies_breadcrumb") || "Vacancies" },
            ]}
        >
            <div className="space-y-24 -mt-8">
                {/* Search & Filter Bar */}
                <motion.section
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                    className="relative z-20"
                >
                    <div className="bg-card p-4 rounded-[2rem] border border-border shadow-2xl flex flex-col md:flex-row gap-4 items-center">
                        <div className="flex-1 relative w-full">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search by job title, company, or keywords..."
                                className="w-full pl-12 pr-4 py-4 rounded-xl bg-background border border-border focus:border-primary outline-none transition-colors"
                            />
                        </div>
                        <div className="flex gap-4 w-full md:w-auto">
                            <button className="flex-1 md:flex-none px-6 py-4 rounded-xl bg-muted border border-border flex items-center justify-center gap-2 font-bold hover:bg-muted/80 transition-colors">
                                <Filter className="w-4 h-4" /> Filters
                            </button>
                            <button className="flex-1 md:flex-none px-8 py-4 rounded-xl bg-primary text-white font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-primary/20">
                                Find Jobs
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
                        {["Development", "Design", "Marketing", "Data Science", "Management"].map(tag => (
                            <span key={tag} className="px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-widest cursor-pointer hover:bg-primary/10 transition-colors">
                                {tag}
                            </span>
                        ))}
                    </div>
                </motion.section>

                {/* Job List */}
                <section>
                    <div className="flex items-center justify-between mb-12">
                        <h2 className="text-3xl font-black tracking-tight flex items-center gap-3">
                            Latest Openings
                            <span className="text-sm font-medium bg-muted px-3 py-1 rounded-full text-muted-foreground">
                                {vacancies.length} active roles
                            </span>
                        </h2>
                        <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                            Sorted by: <span className="font-bold text-foreground cursor-pointer hover:text-primary transition-colors">Newest first</span>
                        </div>
                    </div>

                    <motion.div
                        initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                        className="grid gap-6"
                    >
                        {vacancies.map((v, idx) => (
                            <motion.div
                                key={v.id}
                                variants={fadeUpVariants}
                                className={`group relative p-8 rounded-[2.5rem] bg-card border transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 ${v.featured ? 'border-primary/30 ring-1 ring-primary/10' : 'border-border'}`}
                            >
                                {v.featured && (
                                    <div className="absolute -top-3 left-8 px-4 py-1 bg-primary text-white text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">
                                        Featured Role
                                    </div>
                                )}

                                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                                    <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-inner border border-border flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <img src={v.logo} alt={v.company} className="w-full h-full object-cover" />
                                    </div>

                                    <div className="flex-1 space-y-4">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-2xl font-black group-hover:text-primary transition-colors">{v.title}</h3>
                                                {v.featured && <Star className="w-5 h-5 text-amber-500 fill-amber-500" />}
                                            </div>
                                            <div className="flex items-center gap-2 text-primary font-bold">
                                                <Building2 className="w-4 h-4" /> {v.company}
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap gap-y-2 gap-x-6 text-sm text-muted-foreground font-light">
                                            <span className="flex items-center gap-2"><Briefcase className="w-4 h-4" />{v.type}</span>
                                            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" />{v.location}</span>
                                            <span className="flex items-center gap-2"><DollarSign className="w-4 h-4" />{v.salary}</span>
                                            <span className="flex items-center gap-2"><Clock className="w-4 h-4" />{v.posted}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 lg:border-l lg:pl-8 border-border">
                                        <button className="flex-1 lg:flex-none px-8 py-4 rounded-xl bg-primary text-white font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                                            Apply Now <ArrowRight className="w-4 h-4" />
                                        </button>
                                        <button className="p-4 rounded-xl bg-muted border border-border hover:bg-muted/80 transition-colors">
                                            <Star className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* Talent Pool CTA */}
                <section className="pb-20">
                    <div className="bg-slate-900 rounded-[3.5rem] p-12 lg:p-20 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                            <div className="max-w-xl text-center lg:text-left">
                                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Didn't find the right role?</h2>
                                <p className="text-slate-400 text-lg font-light leading-relaxed">
                                    Join our Talent Pool and let companies find you. We'll notify you when a role matches your profile and aspirations.
                                </p>
                            </div>
                            <div className="flex flex-wrap justify-center gap-4">
                                <button className="px-10 py-5 bg-white text-slate-900 rounded-2xl font-black text-lg hover:scale-105 transition-transform">
                                    Upload CV
                                </button>
                                <button className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-black text-lg hover:bg-white/20 transition-all">
                                    Create Profile
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default EmployersVacancies;
