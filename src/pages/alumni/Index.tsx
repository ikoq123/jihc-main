import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { Users, Globe, Calendar, Briefcase, Award, Quote, MapPin, ExternalLink, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ALUMNI_HERO = "https://lh3.googleusercontent.com/aida-public/AB6AXuBeJKltbPcwGyKzx3ask0LviEvz2L3CrdlNonw6Wg4NOpYWcnjMuxnqNOQ-895eC7e0MPNAnCd-PfajnJqr-aZVKcuYHU4LF3eDfq757RgXltyIZI7_qSWuY1dDFdB7UfjR4ZCBBZJvlkGVjgZAcqJH17rBfNow5xMVHQsiLGuySEIfYF5_cPv09ppcx0ZubBAnt3go4_rLtn1Ke3X-j1NhECqsBXHQmpAHE3XLaAShIO7slWLgrzhLn6DqcJWnsNXXfDGUPizyh8hX";

const AlumniIndex = () => {
    const { get } = useCopy();

    const stats = [
        { label: "Graduates", value: "5,000+", icon: Users },
        { label: "Countries", value: "15+", icon: Globe },
        { label: "Annual Events", value: "100+", icon: Calendar },
        { label: "Employment Rate", value: "95%", icon: Briefcase },
    ];

    const stories = [
        {
            name: "Aibek Serikov",
            role: "CTO at Digital Horizon",
            class: "Class of '18 • Software Engineering",
            quote: "The foundation I built at JIHC was crucial to my tech career. The practical approach to coding prepared me for the real challenges of the industry.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYHJsASbROFF_dBn_ETrk0hF8qfAx2ngLTS0uYLsP4HhtDRGfapdVMPtalVGqn4GuLf85Ytjs7GUKkxwC6lXUv3imgwC4_fBa-4hv88Y6wgsaqfrz2fWWKQUP44kPfFWb6ziu0MCoPBXKjxcd3hGWmApmTWPshvAXpkbMueJbyTzSz4rkpMg17enVzS7Ef7YXWIAx4tibGt3uP8GoQlSewlL5SUvP0AZyZz3YxCWqUdYMGDv9gs2e_f93-lGgq1QVlb84YIluGILEw"
        },
        {
            name: "Amina Omarova",
            role: "Senior UX Designer at FinTech Hub",
            class: "Class of '20 • Digital Design",
            quote: "Innovation starts with community, and I found mine at the college. The collaborative spirit and creative freedom shaped my design thinking.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6RDyxOObZlkkNgg-WPNraaaRnoXUMSaz0EX9W9NeNJKsbpwAbVL9W2rt9cF2cnLmgm1vit-_KW9vvNSYnHy286DMzZ-u_ZPjXCINw2fu2D9v_lwEcdo_rW0dQ7MmM7sNB9NPX7Bl9o-EGY4lzHKx7vOvGk-o2FPjnSN07JhNnZlRDk_wKq8XUSrvXf9J21_Kmh-MY_G_un8HdhYGA4_FoAWNlEBusp_xBh1s3tGqDc-ZghAPXtB2r86zmUXfI1c9aJiQfhn7hn3sJ"
        },
        {
            name: "Daniyar Kuralov",
            role: "Lead Network Architect",
            class: "Class of '17 • Information Systems",
            quote: "Networking isn't just about cables; it's about people. The connections I made at JIHC are still my strongest professional assets today.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1xYkXvWXt83zY53vJIL3aecgLZe5oEOCBezFmLNcNPBGhCB0WWsuwYIy3sQmZqn5SkA2VYj7FRmQ6VmzM86sHnDro6TpI5p-BIpxO2Qdgz9bF4LZwjAlApkwgRUwNt1Rrfy9wkzJ7w2S3F4eWB5-cNd3w4lWrzX-rZH82uZJmcFaQRY4q9O-oWJj87MHQPzkTKJkg7l9KnislnE5wV4IwD1UJMJ_bj826apduTamNJgwEecSZlB2omqT6VBAZCjTXXXuzw-rZw0cq"
        }
    ];

    const events = [
        { date: "MAR 15", title: "Career Pivot Masterclass", desc: "Expert advice on navigating career transitions in today's tech market.", type: "Workshop" },
        { date: "APR 02", title: "Alumni Annual Gala 2024", desc: "Join us for a night of celebration, networking, and legacy building.", type: "Social" },
        { date: "APR 20", title: "Tech Trends Webinar", desc: "AI and the future of regional development with industry experts.", type: "Webinar" }
    ];

    return (
        <PageSkeleton
            title="Alumni Network & Success"
            description="Connecting our graduates to a global community of innovators, leaders, and creators."
            breadcrumbs={[{ label: get("alumni_breadcrumb") || "Alumni" }]}
        >
            <div className="space-y-32 -mt-8">
                {/* Stats Section */}
                <motion.section
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                    className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10 px-6 bg-card rounded-[2.5rem] border border-border shadow-2xl shadow-primary/5"
                >
                    {stats.map((s, idx) => (
                        <motion.div key={idx} variants={fadeUpVariants} className="text-center group">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform text-primary">
                                <s.icon className="w-6 h-6" />
                            </div>
                            <p className="text-3xl font-black text-foreground">{s.value}</p>
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest mt-1">{s.label}</p>
                        </motion.div>
                    ))}
                </motion.section>

                {/* Success Stories */}
                <section>
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                                <Award className="w-4 h-4" />
                                Inspiring Journeys
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Success Stories</h2>
                            <p className="text-muted-foreground text-xl mt-4 font-light">Real stories from graduates making a difference in the landscape.</p>
                        </div>
                        <Link to="/alumni/stories" className="text-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform group">
                            View all stories <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {stories.map((story, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group flex flex-col bg-card rounded-[2.5rem] p-6 shadow-xl border border-border/50 hover:-translate-y-2 transition-all duration-500"
                            >
                                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                                    <img src={story.image} alt={story.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="flex-1 flex flex-col">
                                    <Quote className="w-10 h-10 text-primary/20 mb-4" />
                                    <p className="text-lg italic text-muted-foreground leading-relaxed flex-1 mb-6">
                                        "{story.quote}"
                                    </p>
                                    <div className="pt-6 border-t border-border mt-auto">
                                        <h4 className="text-xl font-bold">{story.name}</h4>
                                        <p className="text-primary font-semibold text-sm">{story.role}</p>
                                        <p className="text-muted-foreground text-xs mt-1 uppercase tracking-wider">{story.class}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Regional Presence Map-like Section */}
                <section className="relative p-12 lg:p-20 rounded-[3.5rem] bg-slate-900 text-white overflow-hidden">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
                    <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                        <div className="max-w-xl">
                            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">A Nationwide Community</h2>
                            <p className="text-slate-400 text-lg leading-relaxed mb-10 font-light">
                                From Astana to Almaty, and reaching out to international hubs. Our network spans diverse cities, providing you with professional connections wherever you go.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                {["Almaty Hub", "Astana Chapter", "Taraz Connection", "Global Network"].map((tag, idx) => (
                                    <span key={idx} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="relative aspect-video bg-white/5 rounded-[2.5rem] border border-white/10 flex items-center justify-center group overflow-hidden">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgHCOfkzavh0GJp0B2jLqzdGTzHmhF0mBzKG4UTuHu1vZ-fPpp60SvZGySD50Am29Rlde1SdRR1vqSda7efq4n6FY8n9IwuoLoFPexh8qO496PsV5TjtqhiEIMTokmzXOTgVdpWTu1ju-iSgETp2dZx-iq6asFrSWwTJTlu_plM2NFb2a5wHyiXlQK0P_FpY2UlyxamumK5Ajt8vjgurURALLyb_8M1xY2iiWuW4fkm0NhZGRpuznH-YHVLlcz5-HHqSOIQwFYLg80" alt="Map" className="opacity-20 grayscale brightness-200" />
                            {/* Animated markers */}
                            <div className="absolute top-[30%] left-[40%] text-primary animate-pulse"><MapPin /></div>
                            <div className="absolute top-[50%] left-[60%] text-blue-400 animate-bounce transition-all duration-3000"><MapPin size={18} /></div>
                            <div className="absolute top-1/4 left-2/3 text-indigo-400 animate-pulse"><MapPin size={22} /></div>
                        </div>
                    </div>
                </section>

                {/* Events Section */}
                <section>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Upcoming Networking Events</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
                            Connect, learn, and grow with fellow alumni in our curated events.
                        </p>
                    </div>

                    <div className="grid gap-6 max-w-4xl mx-auto">
                        {events.map((event, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-card p-8 rounded-[2rem] border border-border hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all group"
                            >
                                <div className="w-20 h-20 bg-primary/10 rounded-2xl flex flex-col items-center justify-center text-primary flex-shrink-0 group-hover:scale-110 transition-transform">
                                    <span className="text-xs font-bold uppercase tracking-widest">{event.date.split(' ')[0]}</span>
                                    <span className="text-3xl font-black">{event.date.split(' ')[1]}</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="px-3 py-1 rounded-full bg-muted text-foreground text-[10px] font-black uppercase tracking-widest">
                                            {event.type}
                                        </span>
                                    </div>
                                    <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{event.title}</h3>
                                    <p className="text-muted-foreground font-light text-sm mt-1">{event.desc}</p>
                                </div>
                                <Link to="/calendar" className="mt-4 sm:mt-0 px-6 py-3 rounded-full bg-primary text-white font-bold text-sm hover:scale-105 transition-transform inline-block">
                                    Register
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* CTA Section */}
                <section className="pb-20">
                    <div className="relative overflow-hidden bg-primary rounded-[3.5rem] px-8 py-20 text-center shadow-3xl shadow-primary/20">
                        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
                        <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                            <h2 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">Ready to reconnect?</h2>
                            <p className="text-blue-100 text-xl font-light">
                                Join the official alumni portal today to access exclusive resources, job boards, and mentorship opportunities.
                            </p>
                            <div className="flex flex-wrap justify-center gap-6 pt-4">
                                <Link to="/college/contacts" className="bg-white text-primary px-12 py-5 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl text-lg inline-block">
                                    Join Network
                                </Link>
                                <Link to="/college/contacts" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-12 py-5 rounded-2xl font-bold hover:bg-white/20 transition-all text-lg flex items-center gap-2">
                                    Alumni Portal <ExternalLink className="w-5 h-5" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default AlumniIndex;
