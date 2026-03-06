import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { Quote, MessageSquare, Award, ArrowRight, UserPlus } from "lucide-react";

const StoriesPage = () => {
    const { get } = useCopy();

    const stories = [
        {
            name: "Aibek Serikov",
            role: "CTO at Digital Horizon",
            class: "Class of '18 • Software Engineering",
            quote: "JIHC didn't just teach me how to code; it taught me how to think. The environment of innovation and the support from mentors gave me the confidence to build my own startup right after graduation.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYHJsASbROFF_dBn_ETrk0hF8qfAx2ngLTS0uYLsP4HhtDRGfapdVMPtalVGqn4GuLf85Ytjs7GUKkxwC6lXUv3imgwC4_fBa-4hv88Y6wgsaqfrz2fWWKQUP44kPfFWb6ziu0MCoPBXKjxcd3hGWmApmTWPshvAXpkbMueJbyTzSz4rkpMg17enVzS7Ef7YXWIAx4tibGt3uP8GoQlSewlL5SUvP0AZyZz3YxCWqUdYMGDv9gs2e_f93-lGgq1QVlb84YIluGILEw",
            accent: "blue"
        },
        {
            name: "Amina Omarova",
            role: "Senior UX Designer at FinTech Hub",
            class: "Class of '20 • Digital Design",
            quote: "The design labs at JIHC are some of the best I've seen. Having access to professional tools and a curriculum that evolves with the industry allowed me to transition seamlessly into a senior role.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6RDyxOObZlkkNgg-WPNraaaRnoXUMSaz0EX9W9NeNJKsbpwAbVL9W2rt9cF2cnLmgm1vit-_KW9vvNSYnHy286DMzZ-u_ZPjXCINw2fu2D9v_lwEcdo_rW0dQ7MmM7sNB9NPX7Bl9o-EGY4lzHKx7vOvGk-o2FPjnSN07JhNnZlRDk_wKq8XUSrvXf9J21_Kmh-MY_G_un8HdhYGA4_FoAWNlEBusp_xBh1s3tGqDc-ZghAPXtB2r86zmUXfI1c9aJiQfhn7hn3sJ",
            accent: "rose"
        },
        {
            name: "Daniyar Kuralov",
            role: "Lead Network Architect",
            class: "Class of '17 • Information Systems",
            quote: "I came for the degree, but I stayed for the community. The network I built here — both with peers and industry partners — remains my most valuable professional resource five years later.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1xYkXvWXt83zY53vJIL3aecgLZe5oEOCBezFmLNcNPBGhCB0WWsuwYIy3sQmZqn5SkA2VYj7FRmQ6VmzM86sHnDro6TpI5p-BIpxO2Qdgz9bF4LZwjAlApkwgRUwNt1Rrfy9wkzJ7w2S3F4eWB5-cNd3w4lWrzX-rZH82uZJmcFaQRY4q9O-oWJj87MHQPzkTKJkg7l9KnislnE5wV4IwD1UJMJ_bj826apduTamNJgwEecSZlB2omqT6VBAZCjTXXXuzw-rZw0cq",
            accent: "emerald"
        },
        {
            name: "Kairat Nurova",
            role: "Data Scientist at Global Tech",
            class: "Class of '19 • Data Science",
            quote: "The rigor of the academic program combined with hands-on project work is what sets JIHC apart. I was able to present my research at an international conference before even graduating.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
            accent: "violet"
        },
        {
            name: "Saniya Temir",
            role: "Security Engineer",
            class: "Class of '21 • Cybersecurity",
            quote: "Defending systems requires a specific mindset that my professors helped me cultivate. Today I protect critical infrastructure, using the same ethical hacking principles I learned here.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
            accent: "amber"
        },
        {
            name: "Murat Isakov",
            role: "Managing Director",
            class: "Class of '16 • Business Admin",
            quote: "Leadership isn't about the title; it's about service. JIHC's focus on social responsibility and community impact has stayed with me through every leadership role I've taken on.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop",
            accent: "cyan"
        }
    ];

    const accentColors: any = {
        blue: "text-blue-500 bg-blue-500/10",
        rose: "text-rose-500 bg-rose-500/10",
        emerald: "text-emerald-500 bg-emerald-500/10",
        violet: "text-violet-500 bg-violet-500/10",
        amber: "text-amber-500 bg-amber-500/10",
        cyan: "text-cyan-500 bg-cyan-500/10",
    };

    return (
        <PageSkeleton
            title="Voices of Excellence"
            description="Our graduates are our greatest legacy. Discover how JIHC shaped the careers and lives of these remarkable individuals."
            breadcrumbs={[
                { label: get("alumni_breadcrumb") || "Alumni", href: "/alumni" },
                { label: get("alumni_stories_breadcrumb") || "Success Stories" },
            ]}
        >
            <div className="space-y-32 -mt-8">
                {/* Intro Section */}
                <motion.section
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                    className="flex flex-col lg:flex-row gap-16 items-start"
                >
                    <motion.div variants={fadeUpVariants} className="lg:w-1/3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                            <MessageSquare className="w-4 h-4" />
                            Alumni Voices
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">Beyond the Graduation Cap</h2>
                        <p className="text-muted-foreground text-lg mt-6 font-light leading-relaxed">
                            Every graduate has a story. From first-generation students to industry leaders, explore the diverse paths taken by our alumni community.
                        </p>
                    </motion.div>

                    <motion.div variants={fadeUpVariants} className="lg:w-2/3 grid grid-cols-2 gap-4">
                        <div className="bg-primary group p-8 rounded-[2.5rem] text-white flex flex-col justify-between aspect-square">
                            <Award className="w-12 h-12" />
                            <div>
                                <p className="text-4xl font-black">95%</p>
                                <p className="text-sm font-medium opacity-80 uppercase tracking-widest mt-2">Career Placement</p>
                            </div>
                        </div>
                        <div className="bg-muted p-8 rounded-[2.5rem] flex flex-col justify-between aspect-square">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="w-12 h-12 rounded-full border-4 border-muted bg-slate-300 overflow-hidden">
                                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Alumni" />
                                    </div>
                                ))}
                                <div className="w-12 h-12 rounded-full border-4 border-muted bg-primary flex items-center justify-center text-[10px] font-black text-white">
                                    +5K
                                </div>
                            </div>
                            <div>
                                <p className="text-2xl font-black">Join the Network</p>
                                <p className="text-xs text-muted-foreground mt-1">Connect with thousands of graduates worldwide.</p>
                            </div>
                        </div>
                    </motion.div>
                </motion.section>

                {/* Stories Grid */}
                <section>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {stories.map((story, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group flex flex-col bg-card rounded-[3rem] overflow-hidden border border-border shadow-xl hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
                            >
                                <div className="aspect-[4/3] overflow-hidden relative">
                                    <img
                                        src={story.image}
                                        alt={story.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 blur-sm group-hover:blur-0 grayscale group-hover:grayscale-0"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className={`absolute top-6 right-6 w-12 h-12 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20 ${accentColors[story.accent]}`}>
                                        <Quote className="w-6 h-6" />
                                    </div>
                                </div>
                                <div className="p-10 flex-1 flex flex-col">
                                    <p className="text-xl italic text-foreground leading-relaxed flex-1 mb-8 font-light">
                                        "{story.quote}"
                                    </p>
                                    <div className="pt-8 border-t border-border mt-auto">
                                        <h4 className="text-2xl font-black">{story.name}</h4>
                                        <div className="flex items-center gap-2 text-primary font-bold text-sm mt-1">
                                            {story.role}
                                            <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                                        </div>
                                        <p className="text-muted-foreground text-xs mt-2 uppercase tracking-[0.2em] font-black">{story.class}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Submission CTA */}
                <section className="pb-20">
                    <div className="relative p-12 lg:p-20 rounded-[4rem] bg-slate-900 text-white overflow-hidden text-center lg:text-left">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
                        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/20 blur-[120px] rounded-full" />

                        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                            <div className="max-w-2xl">
                                <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Have a story to share?</h2>
                                <p className="text-slate-400 text-xl font-light leading-relaxed">
                                    Your journey can inspire the next generation of students. We would love to hear where your JIHC education has taken you.
                                </p>
                            </div>
                            <button className="flex items-center gap-3 bg-white text-slate-900 px-12 py-6 rounded-[2rem] font-black text-lg hover:scale-105 transition-transform group whitespace-nowrap">
                                <UserPlus className="w-6 h-6" />
                                Share Your Story
                            </button>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default StoriesPage;
