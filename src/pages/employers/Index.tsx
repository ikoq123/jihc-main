import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { Building2, Handshake, Users, TrendingUp, Briefcase, Quote, CheckCircle, ExternalLink, ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const EmployersIndex = () => {
    const { get } = useCopy();

    const partners = [
        { name: "NexusTech", icon: Building2 },
        { name: "MediCare+", icon: Building2 },
        { name: "Finch Bank", icon: Building2 },
        { name: "VoltEnergy", icon: Building2 },
        { name: "AeroSpace", icon: Building2 },
    ];

    const stats = [
        { label: "Employment Rate", value: "95%", icon: TrendingUp },
        { label: "Corp Partners", value: "120+", icon: Building2 },
        { label: "Internships Yearly", value: "500+", icon: Users },
        { label: "Innovation Rank", value: "#1", icon: Handshake },
    ];

    return (
        <PageSkeleton
            title="Industry Partnerships & Careers"
            description="Empowering the next generation of innovators through strong corporate bridge-building."
            breadcrumbs={[{ label: get("employers_breadcrumb") || "Employers" }]}
        >
            <div className="space-y-32 -mt-8">
                {/* Hero Feature Area */}
                <motion.section
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                    className="flex flex-col lg:flex-row gap-12 items-center"
                >
                    <div className="flex-1 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Recruiting Season Open
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                            Partner with <br />
                            <span className="text-primary">Future Talent</span>
                        </h2>
                        <p className="text-muted-foreground text-xl font-light leading-relaxed max-w-xl">
                            Connect with ready-to-work professionals in Software Engineering, Data Science, and Digital Design. Access a diverse pool of innovators.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link to="/college/contacts" className="px-8 py-4 bg-primary text-white rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-primary/20">
                                Become a Partner <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/specialties" className="px-8 py-4 bg-muted border border-border rounded-2xl font-bold hover:bg-muted/80 transition-colors inline-block">
                                Corporate Training
                            </Link>
                        </div>
                    </div>
                    <div className="flex-1 relative">
                        <div className="aspect-[4/3] rounded-[3rem] overflow-hidden shadow-2xl relative group">
                            <img
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDz6sOMmS8dwnMeYFnS_Xe4zgZYgQWqBtg20TO56L2VdtDCFo8zuZHrANCdBfBB9FEG8d7fMn5sPIPJVKor1fHnV1wk3wMDXn8-CgLtw3csKK35XfIDm5YZtnP937o1DLp-S-xOG2MLl0SNmuDcWJZ7atbTt3U4W-d-iH8c-VkvcABS01GeHjtbGTIQxMPy4U8ZSptSIPSi1odzDHmo_I5GGtl52kJqI2IvyiXaF9FFlI31s7dR0xc83byCPhTqXv7lu32O2koDKBfe"
                                alt="Students Collaborating"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-x-6 bottom-6 p-6 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl text-white">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-sm font-medium opacity-80 mb-1 leading-none">Employment Rate</p>
                                        <div className="flex items-center gap-2">
                                            <span className="text-4xl font-black">95%</span>
                                            <TrendingUp className="text-emerald-400" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium opacity-80 mb-1 leading-none">Regional Rank</p>
                                        <span className="text-2xl font-bold">#1 Expert</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>

                {/* Logo Strip */}
                <section className="py-12 border-y border-border">
                    <p className="text-center text-xs font-black text-muted-foreground uppercase tracking-[0.3em] mb-12">Trusted by Industry Leaders</p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 hover:opacity-100 transition-opacity">
                        {partners.map((p, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-xl font-bold text-foreground">
                                <p.icon className="w-6 h-6 text-primary" />
                                {p.name}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Engagement Section */}
                <section className="grid lg:grid-cols-2 gap-20">
                    <div className="space-y-12">
                        <div>
                            <h2 className="text-4xl font-black tracking-tight mb-6">Recruit Top-Tier Talent</h2>
                            <p className="text-muted-foreground text-lg leading-relaxed font-light">
                                Our graduates are trained in cutting-edge technologies and modern business practices. By partnering with us, you gain exclusive access to career fairs and on-campus interviews.
                            </p>
                        </div>

                        {/* Testimonial */}
                        <div className="bg-card p-10 rounded-[3rem] border border-border relative group shadow-xl">
                            <Quote className="w-12 h-12 text-primary/10 absolute top-8 left-8" />
                            <blockquote className="relative z-10 pt-6">
                                <p className="text-xl italic text-foreground leading-relaxed mb-8">
                                    "The caliber of students we hire from JIHC is unmatched. They come prepared not just with technical skills, but with the problem-solving mindset we need in tech today."
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-14 h-14 rounded-full bg-slate-200 overflow-hidden">
                                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAbYq6GIR91uca-GYApW0eXSUkmVpDhujKnXqD9uUaEQtg1BrxBqvu4yWckSrXtG_a0iOmbDTUOUA0Nu9K5g24VJI2c-abqpD_3dKcykwBJTNgknwxZ2W3lrE7ISUUzwSQ9ksXXymSHV-gv_syaVjG5kZl68VrzlOTHDFiw5ALEGLswKcLTv-Sr0gMkVSLbTBKaqT1D9F6dJKX8hGVvBBLUNDKec1Io9kMkVSjP4arpj42B5jVDaS3Os_BnW55zpO-7qQtAf10uyzV" alt="Sarah Jenkins" />
                                    </div>
                                    <div>
                                        <p className="font-black text-foreground">Sarah Jenkins</p>
                                        <p className="text-sm text-primary font-bold">VP of Engineering, Finch Bank</p>
                                    </div>
                                </div>
                            </blockquote>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((s, idx) => (
                                <div key={idx} className="p-6 rounded-2xl bg-muted border border-border">
                                    <p className="text-3xl font-black text-primary mb-1">{s.value}</p>
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="sticky top-24 bg-card rounded-[3.5rem] border border-border shadow-3xl overflow-hidden">
                            <div className="bg-muted p-8 border-b border-border flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-black">Post an Opportunity</h3>
                                    <p className="text-muted-foreground text-sm">Reach qualified students instantly.</p>
                                </div>
                                <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                                    <CheckCircle />
                                </div>
                            </div>
                            <div className="p-10 space-y-8">
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-black uppercase tracking-widest text-muted-foreground">Job Title</label>
                                        <input type="text" className="w-full px-6 py-4 rounded-xl bg-background border border-border focus:border-primary transition-colors outline-none" placeholder="e.g. Software Engineer Intern" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black uppercase tracking-widest text-muted-foreground">Employment Type</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {["Full-Time", "Internship", "Part-Time"].map(type => (
                                                <button key={type} className="px-4 py-3 rounded-xl border border-border text-xs font-bold hover:bg-primary hover:text-white transition-colors">
                                                    {type}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-black uppercase tracking-widest text-muted-foreground">Description</label>
                                        <textarea className="w-full px-6 py-4 rounded-xl bg-background border border-border focus:border-primary transition-colors outline-none resize-none" rows={4} placeholder="Briefly describe the role..." />
                                    </div>
                                </div>
                                <button className="w-full py-5 bg-primary text-white rounded-2xl font-black text-lg hover:scale-[1.02] transition-transform shadow-xl shadow-primary/20">
                                    Preview & Submit
                                </button>
                                <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">
                                    Agreement with <span className="text-primary cursor-pointer hover:underline">Employer Partnership Terms</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Final Section */}
                <section className="pb-20">
                    <div className="bg-primary rounded-[4rem] px-8 py-20 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full" />
                        <h2 className="text-4xl md:text-6xl font-black mb-6 relative z-10">Ready to build your team?</h2>
                        <p className="text-blue-100 text-xl font-light mb-12 max-w-2xl mx-auto relative z-10">
                            Join over 500+ companies hiring from our regional talent pool today. Start your journey with JIHC.
                        </p>
                        <div className="flex flex-wrap justify-center gap-6 relative z-10">
                            <Link to="/college/contacts" className="px-12 py-5 bg-white text-primary rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl inline-block">
                                Create Account
                            </Link>
                            <Link to="/college/contacts" className="px-12 py-5 bg-primary-foreground/10 backdrop-blur-md border border-white/20 text-white rounded-2xl font-black text-lg hover:bg-white/10 transition-colors inline-block">
                                Contact Services
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default EmployersIndex;
