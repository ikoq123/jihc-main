import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "react-router-dom";
import { useState } from "react";
import {
    ShieldCheck,
    Heart,
    GraduationCap,
    Calendar,
    MapPin,
    CreditCard,
    Phone,
    MessageCircle,
    ChevronDown,
    Plus,
    Minus,
    Bell,
    CheckCircle2
} from "lucide-react";

const ParentsIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const [openFaq, setOpenFaq] = useState<number | null>(0);

    const faqs = [
        {
            q: language === 'ru' ? "Как оплатить обучение?" : language === 'kk' ? "Оқу ақысын қалай төлеймін?" : "How do I pay tuition fees?",
            a: language === 'ru' ? "Оплата обучения производится через родительский портал или банковской картой. Доступны гибкие планы оплаты." : "Tuition payments can be made securely online through the Parent Portal using a credit card or electronic check. Flexible semester plans are available."
        },
        {
            q: language === 'ru' ? "Безопасен ли кампус?" : language === 'kk' ? "Кампус қауіпсіз бе?" : "Is the campus safe?",
            a: language === 'ru' ? "Безопасность — наш главный приоритет. Круглосуточная охрана, видеонаблюдение и контроль доступа." : "Safety is our top priority. Our campus is monitored 24/7 by dedicated security personnel with smart access systems in all dormitories."
        },
        {
            q: language === 'ru' ? "Где посмотреть успеваемость?" : language === 'kk' ? "Үлгерімді қайдан көруге болады?" : "Where can I see grades?",
            a: language === 'ru' ? "Оценки и посещаемость доступны в Личном кабинете родителя. Логин выдается при поступлении." : "Academic progress, including attendance and grades, is updated in real-time in the secure Parent Dashboard."
        }
    ];

    const stats = [
        { label: "Safety Rating", value: "A+", icon: ShieldCheck, color: "emerald" },
        { label: "Graduation Rate", value: "88%", icon: GraduationCap, color: "blue" },
        { label: "Parent Satisfaction", value: "4.9/5", icon: Heart, color: "rose" }
    ];

    return (
        <PageSkeleton
            title="parents_title"
            description="parents_desc"
            breadcrumbs={[{ label: get("parents_breadcrumb") }]}
        >
            <div className="space-y-24 -mt-8">
                {/* Hero Section Extension */}
                <section className="relative p-12 lg:p-20 rounded-[4rem] bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-2xl overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full -mr-48 -mt-48" />
                    <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-3/5 space-y-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 text-xs font-black uppercase tracking-widest">
                                <Bell className="w-4 h-4" />
                                {language === 'ru' ? 'С заботой о будущем' : 'Partnering in Success'}
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black leading-tight">
                                {language === 'ru' ? 'Поддерживаем путь вашего ребенка' : 'Supporting Your Child’s Journey'}
                            </h2>
                            <p className="text-muted-foreground text-xl font-light leading-relaxed max-w-xl">
                                {language === 'ru'
                                    ? 'Мы ценим ваше доверие и стремимся обеспечить прозрачную связь и лучший опыт для вашей семьи.'
                                    : 'A college education is a major milestone. We are here to partner with you to ensure your student excels academically and socially.'}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/calendar">
                                    <button className="h-14 px-8 rounded-2xl bg-primary text-white font-bold hover:scale-105 transition-all shadow-xl shadow-primary/20">
                                        Academic Calendar
                                    </button>
                                </Link>
                                <Link to="/parents/faq">
                                    <button className="h-14 px-8 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white font-bold hover:bg-slate-200 transition-all border border-transparent hover:border-slate-200">
                                        Parent FAQ
                                    </button>
                                </Link>
                            </div>
                        </div>
                        <div className="lg:w-2/5 grid grid-cols-1 gap-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-8 rounded-3xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 flex items-center justify-between group hover:border-primary/20 transition-all"
                                >
                                    <div className="flex items-center gap-6">
                                        <div className={`p-4 rounded-2xl bg-${stat.color}-500/10 text-${stat.color}-500`}>
                                            <stat.icon className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black text-muted-foreground uppercase">{stat.label}</p>
                                            <p className="text-2xl font-black">{stat.value}</p>
                                        </div>
                                    </div>
                                    <div className="text-slate-200 group-hover:text-primary transition-colors">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Resource Dashboard Grid */}
                <section>
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl font-black">Parent Resources</h2>
                        <p className="text-muted-foreground text-lg font-light">Everything you need to stay informed and connected.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Financial Aid", icon: CreditCard, color: "blue", link: "/admissions/fees" },
                            { title: "Campus Safety", icon: ShieldCheck, color: "emerald", link: "/infrastructure" },
                            { title: "Campus Map", icon: MapPin, color: "amber", link: "/infrastructure" },
                            { title: "Hotline", icon: Phone, color: "rose", link: "/college/contacts" }
                        ].map((item, i) => (
                            <Link to={item.link} key={i}>
                                <motion.div
                                    whileHover={{ y: -10 }}
                                    className="p-10 rounded-[2.5rem] bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 shadow-xl text-center group"
                                >
                                    <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/10 text-${item.color}-500 flex items-center justify-center mx-auto mb-8 group-hover:bg-primary group-hover:text-white transition-all`}>
                                        <item.icon className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-xs font-black text-muted-foreground uppercase opacity-60">View Details</p>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* FAQ Quick View */}
                <section className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-white overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 pointer-events-none" />
                    <div className="grid lg:grid-cols-2 gap-20 relative z-10">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-black mb-8">Common Questions</h2>
                            <p className="text-slate-400 text-lg font-light mb-12">
                                We know you have questions. Here are the most common things parents ask us about our campus and academics.
                            </p>
                            <Link to="/parents/faq">
                                <button className="px-10 py-4 rounded-full border-2 border-white/20 hover:bg-white hover:text-slate-900 font-bold transition-all">
                                    View All FAQ
                                </button>
                            </Link>
                        </div>
                        <div className="space-y-4">
                            {faqs.map((faq, idx) => (
                                <div
                                    key={idx}
                                    className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
                                >
                                    <button
                                        onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                                        className="w-full p-8 text-left flex items-center justify-between"
                                    >
                                        <span className="text-xl font-bold">{faq.q}</span>
                                        {openFaq === idx ? <Minus className="w-6 h-6 text-primary" /> : <Plus className="w-6 h-6" />}
                                    </button>
                                    <AnimatePresence>
                                        {openFaq === idx && (
                                            <motion.div
                                                initial={{ height: 0 }}
                                                animate={{ height: "auto" }}
                                                exit={{ height: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="p-8 pt-0 text-slate-400 leading-relaxed italic">
                                                    "{faq.a}"
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Contact CTA */}
                <section className="pb-32">
                    <div className="p-12 md:p-20 rounded-[4rem] bg-gradient-to-tr from-primary to-indigo-600 text-white text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/5 opacity-20" />
                        <MessageCircle className="w-16 h-16 mx-auto mb-8 opacity-40" />
                        <h2 className="text-4xl md:text-6xl font-black mb-6">Need a consultation?</h2>
                        <p className="text-blue-100 text-xl font-light mb-12 max-w-2xl mx-auto">
                            Our parent support team is ready to answer your specific questions via phone or email.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <a href="mailto:info@jihc.kz" className="px-12 py-5 bg-white text-primary rounded-[2rem] font-black text-lg hover:scale-105 transition-transform shadow-2xl inline-block">
                                Send a Message
                            </a>
                            <a href="tel:+77272222222" className="px-12 py-5 bg-primary-dark/30 backdrop-blur-md border border-white/20 text-white rounded-[2rem] font-black text-lg hover:bg-white/10 transition-all inline-block">
                                Call Support
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default ParentsIndex;
