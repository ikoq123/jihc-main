import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useState, useMemo } from "react";
import {
    Search,
    HelpCircle,
    MessageCircle,
    CreditCard,
    Clock,
    ShieldCheck,
    Home,
    Plus,
    Minus,
    ArrowRightCircle,
    BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";

const ParentsFaq = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const [searchTerm, setSearchTerm] = useState("");
    const [activeCat, setActiveCat] = useState("all");
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const categories = [
        { id: "payments", label: language === 'ru' ? "Оплата" : language === 'kk' ? "Төлем" : "Payments", icon: CreditCard },
        { id: "campus", label: language === 'ru' ? "Кампус" : language === 'kk' ? "Кампус" : "Campus", icon: Clock },
        { id: "safety", label: language === 'ru' ? "Безопасность" : language === 'kk' ? "Қауіпсіздік" : "Safety", icon: ShieldCheck },
        { id: "housing", label: language === 'ru' ? "Жилье" : language === 'kk' ? "Тұрғын үй" : "Housing", icon: Home },
    ];

    const faqs = [
        {
            cat: "payments",
            q: language === 'ru' ? "Как оплатить обучение?" : language === 'kk' ? "Оқу ақысын қалай төлеймін?" : "How do I pay tuition fees?",
            a: language === 'ru' ? "Оплата обучения может быть произведена безопасно онлайн через Портал для родителей с помощью кредитной карты или электронного чека." : "Tuition payments can be made securely online through the Parent Portal using a credit card or electronic check. We also offer semester-based payment plans."
        },
        {
            cat: "campus",
            q: language === 'ru' ? "Какие часы посещения?" : language === 'kk' ? "Келу уақыты қандай?" : "What are the visiting hours?",
            a: language === 'ru' ? "Родители могут посещать кампус в любое время! Обычно гости допускаются с 9:00 до 23:00." : "Parents are welcome to visit campus at any time! However, residence halls have specific guest policies. Generally, guests are allowed between 9 AM and 11 PM."
        },
        {
            cat: "safety",
            q: language === 'ru' ? "Как обеспечивается безопасность?" : language === 'kk' ? "Қауіпсіздік қалай қамтамасыз етіледі?" : "How is campus security managed?",
            a: language === 'ru' ? "Наш кампус круглосуточно охраняется службой безопасности. Мы используем сеть камер наблюдения и доступы по картам." : "Our campus is monitored 24/7 by our dedicated Campus Safety team. We utilize a comprehensive network of security cameras and card-access systems."
        },
        {
            cat: "housing",
            q: language === 'ru' ? "Где найти информацию о жилье?" : language === 'kk' ? "Жатақхана туралы ақпаратты қайдан табуға болады?" : "Where can I find housing information?",
            a: language === 'ru' ? "Подробная информация о жилье, включая планы этажей и виртуальные туры, доступна на сайте Студенческого быта." : "Detailed housing information, including floor plans and virtual tours, is available on the Residential Life website."
        },
        {
            cat: "campus",
            q: language === 'ru' ? "Как проверить успеваемость?" : language === 'kk' ? "Үлгерімді қалай тексеруге болады?" : "How can I check academic progress?",
            a: language === 'ru' ? "Родители могут просматривать оценки и посещаемость через Личный кабинет родителя." : "Parents can view grades and attendance records through the secure Parent Portal. Reports are also sent via email monthly."
        }
    ];

    const filteredFaqs = useMemo(() => {
        return faqs.filter(faq => {
            const matchesSearch = faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
                faq.a.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCat = activeCat === "all" || faq.cat === activeCat;
            return matchesSearch && matchesCat;
        });
    }, [searchTerm, activeCat, language]);

    return (
        <PageSkeleton
            title="parents_faq_title"
            description="parents_faq_desc"
            breadcrumbs={[
                { label: get("parents_breadcrumb"), href: "/parents" },
                { label: "FAQ" }
            ]}
        >
            <div className="space-y-20 -mt-8">
                {/* Search Bar & Category Filters */}
                <section className="flex flex-col items-center space-y-12">
                    <div className="w-full max-w-4xl relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-7 h-7 text-slate-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder={language === 'ru' ? "Поиск по вопросам..." : "Search for answers..."}
                            className="w-full pl-16 pr-8 py-7 rounded-[2.5rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 text-xl shadow-2xl focus:border-primary outline-none transition-all"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap justify-center gap-4">
                        <button
                            onClick={() => setActiveCat("all")}
                            className={`px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest transition-all ${activeCat === 'all'
                                ? "bg-primary text-white shadow-xl shadow-primary/20"
                                : "bg-slate-100 dark:bg-white/5 text-muted-foreground hover:bg-slate-200"
                                }`}
                        >
                            All
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCat(cat.id)}
                                className={`flex items-center gap-2 px-8 py-3 rounded-full font-black text-sm uppercase tracking-widest transition-all ${activeCat === cat.id
                                    ? "bg-primary text-white shadow-xl shadow-primary/20"
                                    : "bg-slate-100 dark:bg-white/5 text-muted-foreground hover:bg-slate-200"
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {cat.label}
                            </button>
                        ))}
                    </div>
                </section>

                {/* FAQ List */}
                <section className="max-w-4xl mx-auto space-y-6">
                    <AnimatePresence mode="popLayout">
                        {filteredFaqs.map((faq, i) => (
                            <motion.div
                                key={faq.q}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-[2.5rem] overflow-hidden group shadow-xl hover:shadow-2xl transition-all duration-500"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="w-full p-10 text-left flex items-center justify-between"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                                            <HelpCircle className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl md:text-2xl font-black group-hover:text-primary transition-colors">
                                            {faq.q}
                                        </h3>
                                    </div>
                                    <div className={`p-2 rounded-full transition-all ${openIndex === i ? "bg-primary text-white rotate-180" : "bg-slate-100 dark:bg-white/10"}`}>
                                        <Plus className="w-6 h-6" />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openIndex === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-10 pb-10 pl-28 text-muted-foreground text-lg leading-relaxed border-t border-slate-50 dark:border-white/5 pt-8">
                                                {faq.a}
                                                <div className="mt-8 flex gap-4">
                                                    <button className="flex items-center gap-2 text-primary font-bold text-sm">
                                                        Was this helpful?
                                                        <ArrowRightCircle className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {filteredFaqs.length === 0 && (
                        <div className="text-center py-20 bg-slate-50 dark:bg-white/5 rounded-[4rem] border-2 border-dashed border-slate-200 dark:border-white/10">
                            <BookOpen className="w-20 h-20 text-slate-300 mx-auto mb-6" />
                            <h4 className="text-2xl font-bold mb-2">No results found</h4>
                            <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
                        </div>
                    )}
                </section>

                {/* Final Professional Support CTA */}
                <section className="pb-32">
                    <div className="p-12 md:p-20 rounded-[4rem] bg-slate-900 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[150px] group-hover:scale-125 transition-transform duration-1000" />
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                            <div className="max-w-xl space-y-6">
                                <h2 className="text-4xl md:text-5xl font-black text-white">Can't find the answer?</h2>
                                <p className="text-slate-400 text-lg leading-relaxed">
                                    Our administrative office is ready to help you with specific queries regarding policies, payments, or your student's wellbeing.
                                </p>
                            </div>
                            <Link to="/college/contacts" className="px-12 py-5 bg-primary text-white rounded-[2rem] font-black text-lg hover:scale-110 transition-transform shadow-2xl flex items-center gap-3">
                                <MessageCircle className="w-6 h-6" />
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default ParentsFaq;
