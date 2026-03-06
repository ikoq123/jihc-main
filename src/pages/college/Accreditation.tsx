import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { Globe, Lightbulb, ShieldCheck, Download, Check, Award } from "lucide-react";
import { Link } from "react-router-dom";

const IQAA_LOGO = "https://iqaa.kz/images/logo_iqaa_en.png";
const IAAR_LOGO = "https://iaar.agency/template/iaar/img/logo_en.png";
const MON_LOGO = "https://www.gov.kz/uploads/2021/3/2/c7e7b5b7b1b3b5b7b1b3b5b7b1b3b5b7.png"; // Placeholder for Ministry of Education

const AccreditationPage = () => {
    const { get } = useCopy();

    const programCerts = [
        { name: "Computer Systems & Software", category: "IT & Engineering" },
        { name: "Information Systems", category: "Digital Tech" },
        { name: "Accounting and Audit", category: "Economics & Business" },
        { name: "Finance (by Industry)", category: "Legal & Finance" },
        { name: "Technical Maintenance", category: "Engineering" },
        { name: "Network Administration", category: "IT Infrastructure" },
        { name: "Web Development", category: "Software Engineering" },
        { name: "Cybersecurity Systems", category: "Information Security" },
    ];

    return (
        <PageSkeleton
            title="Accreditations & National Rankings"
            description="JIHC is committed to meeting the highest national and international standards of vocational and higher education."
            breadcrumbs={[
                { label: get("college_breadcrumb") || "College", href: "/college/about" },
                { label: get("accreditation_breadcrumb") || "Accreditation" },
            ]}
        >
            <div className="space-y-32 -mt-8">
                {/* Ranking Highlights */}
                <motion.section
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-8"
                >
                    <motion.div
                        variants={fadeUpVariants}
                        className="relative group p-10 md:p-14 rounded-[2rem] bg-gradient-to-br from-primary to-blue-800 text-white overflow-hidden shadow-2xl shadow-primary/20 transition-transform duration-500 hover:-translate-y-2"
                    >
                        <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                            <Globe className="w-64 h-64" strokeWidth={1} />
                        </div>
                        <p className="text-white/80 text-lg font-medium mb-3 uppercase tracking-wider">Independent Agency for Quality Assurance (IQAA)</p>
                        <h3 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">Top 10</h3>
                        <p className="text-xl font-light max-w-xs leading-relaxed opacity-90">
                            Ranked among the top 10 innovation colleges in the Republic of Kazakhstan for technical and professional education.
                        </p>
                    </motion.div>

                    <motion.div
                        variants={fadeUpVariants}
                        className="relative group p-10 md:p-14 rounded-[2rem] bg-card border border-border overflow-hidden shadow-xl transition-transform duration-500 hover:-translate-y-2"
                    >
                        <div className="absolute -right-12 -bottom-12 text-primary opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                            <Lightbulb className="w-64 h-64" strokeWidth={1} />
                        </div>
                        <p className="text-primary text-lg font-bold mb-3 uppercase tracking-widest">Digital Innovation Award</p>
                        <h3 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter text-foreground">
                            Rank A+ <span className="text-2xl md:text-4xl font-bold tracking-normal block md:inline text-muted-foreground">Expert Class</span>
                        </h3>
                        <p className="text-xl font-light text-muted-foreground max-w-xs leading-relaxed">
                            First-tier certification for "Cloud Technologies" and "Mobile Integrated Systems" implementation in curriculum.
                        </p>
                    </motion.div>
                </motion.section>

                {/* Institutional Accreditations */}
                <section>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                                <ShieldCheck className="w-4 h-4" />
                                Institutional Quality
                            </div>
                            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Official Credentials</h2>
                            <p className="text-muted-foreground text-xl mt-4 font-light">Accredited by the Ministry of Education and leading independent agencies.</p>
                        </div>
                        <Link to="/documents" className="text-primary font-bold flex items-center gap-2 hover:translate-x-1 transition-transform group">
                            Download Academic Licenses
                            <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                        </Link>
                    </div>

                    <motion.div
                        initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-[2rem] overflow-hidden border border-border shadow-2xl shadow-primary/5"
                    >
                        {[
                            { logo: IQAA_LOGO, title: "IQAA Institutional", desc: "Institutional accreditation by the Independent Agency for Quality Assurance in Education (IQAA)." },
                            { logo: IAAR_LOGO, title: "IAAR Programmatic", desc: "Specialized programmatic accreditation for our IT and Technical departments by IAAR." },
                            { logo: "https://www.kaznu.kz/Content/Images/logo3.png", title: "National License", desc: "Full state license (Series AA) to conduct educational activities in the Republic of Kazakhstan." }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeUpVariants}
                                className="bg-card p-12 flex flex-col items-center text-center group hover:bg-muted/30 transition-colors duration-500"
                            >
                                <div className="w-32 h-32 mb-10 bg-muted/50 rounded-full flex items-center justify-center p-6 group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0">
                                    <img src={item.logo} alt={item.title} className="w-full h-auto object-contain max-h-20" />
                                </div>
                                <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
                                <p className="text-muted-foreground leading-relaxed text-sm font-light">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* Program-Level Certifications */}
                <section className="relative px-6 py-20 rounded-[3rem] bg-muted/30 overflow-hidden">
                    <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary/5 blur-[100px] rounded-full" />

                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black tracking-tight mb-4">Educational Programs</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
                            All our educational programs are designed according to international professional standards and industrial requirements.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programCerts.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                className="glass p-6 rounded-2xl flex items-start gap-4 hover:bg-card transition-colors duration-300 border border-border/50"
                            >
                                <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-600 flex items-center justify-center shrink-0">
                                    <Check className="w-5 h-5 font-bold" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-foreground">{cert.name}</h5>
                                    <p className="text-[10px] text-muted-foreground mt-1 uppercase font-black tracking-widest">{cert.category}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Final CTA */}
                <motion.section
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center pb-20"
                >
                    <Award className="w-16 h-16 text-primary mx-auto mb-8 animate-pulse" />
                    <h2 className="text-4xl md:text-5xl font-black mb-10 tracking-tight">Become a Part of Our Success</h2>
                    <div className="flex flex-wrap items-center justify-center gap-6">
                        <Link to="/admissions" className="bg-primary text-white px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl shadow-primary/25 text-lg inline-block">
                            Apply for Admission
                        </Link>
                        <Link to="/specialties" className="bg-card text-foreground border border-border px-10 py-5 rounded-2xl font-bold hover:bg-muted transition-colors text-lg inline-block">
                            View Study Programs
                        </Link>
                    </div>
                </motion.section>
            </div>
        </PageSkeleton>
    );
};

export default AccreditationPage;
