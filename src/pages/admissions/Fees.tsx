import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import {
    CreditCard,
    CheckCircle2,
    AlertCircle,
    Banknote,
    Calendar,
    ArrowRight,
    Search,
    Download,
    ShieldCheck,
    Coins,
    Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const AdmissionsFees = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const [searchTerm, setSearchTerm] = useState("");

    const programs = [
        { name: "Information Systems", duration: "2y 10m / 3y 10m", annual: "450,000 ₸", total: "1,275,000 ₸", category: "Tech" },
        { name: "Accounting & Audit", duration: "2y 10m", annual: "400,000 ₸", total: "1,130,000 ₸", category: "Biz" },
        { name: "Tourism & Hospitality", duration: "2y 10m / 3y 10m", annual: "400,000 ₸", total: "1,130,000 ₸", category: "Biz" },
        { name: "Graphic Design", duration: "3y 10m", annual: "480,000 ₸", total: "1,850,000 ₸", category: "Creative" },
        { name: "Finance", duration: "2y 10m", annual: "400,000 ₸", total: "1,130,000 ₸", category: "Biz" },
        { name: "Law / Legal Studies", duration: "2y 10m", annual: "420,000 ₸", total: "1,190,000 ₸", category: "Legal" },
    ];

    const filteredPrograms = programs.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <PageSkeleton
            title="admissions_fees_title"
            description="admissions_fees_desc"
            breadcrumbs={[
                { label: get("admissions_breadcrumb"), href: "/admissions" },
                { label: get("admissions_fees_breadcrumb") },
            ]}
        >
            <div className="space-y-24 -mt-8">
                {/* Header with Search & Info */}
                <section className="flex flex-col md:flex-row items-center justify-between gap-8 p-10 py-12 rounded-[3.5rem] bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-2xl">
                    <div className="flex-1 space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 text-[10px] font-black uppercase tracking-widest">
                            {language === 'ru' ? 'Прозрачное ценообразование' : 'Transparent Pricing'}
                        </div>
                        <h2 className="text-3xl md:text-5xl font-black">Tuition & Fees</h2>
                        <p className="text-muted-foreground font-light max-w-lg">
                            Investing in your education is a commitment to your future. Here is a breakdown of our tuition costs for the 2024-2025 academic year.
                        </p>
                    </div>
                    <div className="w-full md:w-96 space-y-4">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Search programs..."
                                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-slate-50 dark:bg-white/5 border border-transparent focus:border-primary focus:bg-white outline-none transition-all shadow-inner"
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="w-full py-4 rounded-2xl bg-slate-900 text-white font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl">
                            <Download className="w-5 h-5" />
                            Download Price List (PDF)
                        </button>
                    </div>
                </section>

                {/* Pricing Table */}
                <section>
                    <div className="bg-white dark:bg-slate-900 rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-2xl overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10">
                                        <th className="px-10 py-8 text-sm font-black uppercase tracking-widest text-muted-foreground">Specialty / Program</th>
                                        <th className="px-10 py-8 text-sm font-black uppercase tracking-widest text-muted-foreground">Duration</th>
                                        <th className="px-10 py-8 text-sm font-black uppercase tracking-widest text-muted-foreground">Annual Tuition</th>
                                        <th className="px-10 py-8 text-sm font-black uppercase tracking-widest text-muted-foreground text-right">Total Estimate</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 dark:divide-white/5">
                                    {filteredPrograms.map((p, i) => (
                                        <tr key={i} className="group hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                                            <td className="px-10 py-8">
                                                <div className="font-bold text-xl group-hover:text-primary transition-colors">{p.name}</div>
                                                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 mt-2">{p.category}</div>
                                            </td>
                                            <td className="px-10 py-8 font-medium text-muted-foreground">{p.duration}</td>
                                            <td className="px-10 py-8">
                                                <span className="inline-block px-4 py-2 rounded-xl bg-primary/5 text-primary font-black text-lg">
                                                    {p.annual}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-right font-black text-xl text-slate-900 dark:text-white">{p.total}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* Options & Support */}
                <section className="grid lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <h3 className="text-3xl font-black">What's Included</h3>
                        </div>
                        <div className="grid grid-cols-1 gap-4">
                            {[
                                { title: "Academic Resources", desc: "Access to all labs, licensed specialized software, and campus workshops." },
                                { title: "English & IT Certifications", desc: "Support for international certifications integrated into the curriculum." },
                                { title: "Career Services", desc: "Portfolio reviews, interview prep, and priority access to employer events." }
                            ].map((item, i) => (
                                <div key={i} className="p-8 rounded-[2rem] bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 flex gap-6 group hover:border-emerald-500/30 transition-all">
                                    <div className="w-2 h-auto bg-emerald-500 rounded-full opacity-20 group-hover:opacity-100 transition-opacity" />
                                    <div>
                                        <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                                        <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                                <Coins className="w-6 h-6" />
                            </div>
                            <h3 className="text-3xl font-black">Payment Plans</h3>
                        </div>
                        <div className="space-y-4">
                            {[
                                { title: "Full Annual Payment", highlight: "5% Discount", desc: "Save more by paying the full year's tuition in advance.", icon: Zap },
                                { title: "Semester Installments", highlight: "Standard", desc: "Pay in two equal parts, before the start of each semester.", icon: Calendar },
                                { title: "Monthly Flexible", highlight: "Partners", desc: "0% installments for up to 12 months with banking partners.", icon: CreditCard }
                            ].map((opt, i) => (
                                <div key={i} className="p-8 rounded-[2rem] bg-slate-100 dark:bg-white/5 border-2 border-transparent hover:border-primary transition-all flex items-center justify-between group cursor-pointer">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-md">
                                            <opt.icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg">{opt.title}</h4>
                                            <p className="text-xs text-muted-foreground uppercase font-black">{opt.desc}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-black text-primary uppercase tracking-widest">{opt.highlight}</div>
                                        <ArrowRight className="w-6 h-6 ml-auto mt-2 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Important Notice */}
                <section className="pb-32">
                    <div className="p-12 rounded-[3.5rem] bg-amber-50 dark:bg-amber-500/5 border border-amber-100 dark:border-amber-500/20 flex flex-col md:flex-row items-center gap-10">
                        <div className="w-20 h-20 rounded-full bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
                            <AlertCircle className="w-10 h-10" />
                        </div>
                        <div className="flex-1 space-y-2 text-center md:text-left">
                            <h4 className="text-2xl font-black text-amber-900 dark:text-amber-200">Important Note on Billing</h4>
                            <p className="text-amber-800/70 dark:text-amber-200/50 text-lg leading-relaxed">
                                Prices are subject to annual review. Students on full scholarships or grants are exempt from tuition fees but may still be responsible for personal equipment or external certification costs.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default AdmissionsFees;
