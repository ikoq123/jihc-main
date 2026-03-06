import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import {
    BookOpen,
    Globe,
    FileText,
    Database,
    ArrowUpRight,
    Search,
    CheckCircle2,
    Zap,
    Download,
    ExternalLink
} from "lucide-react";

const StudentsLibrary = () => {
    const { get } = useCopy();
    const { language } = useLanguage();

    const resources = [
        {
            icon: BookOpen,
            name: language === 'ru' ? "Портал электронных учебников" : language === 'kk' ? "Электронды оқулықтар порталы" : "E-Textbooks Portal",
            url: "#",
            desc: language === 'ru' ? "Цифровые версии всех учебных курсов" : language === 'kk' ? "Барлық оқу курстарының цифрлық нұсқалары" : "Access digital versions of all course textbooks and supplementary materials.",
            stats: "5,000+ Titles",
            color: "blue"
        },
        {
            icon: Globe,
            name: "JSTOR Academic Archive",
            url: "#",
            desc: language === 'ru' ? "Академические журналы и научные работы" : language === 'kk' ? "Академиялық журналдар мен ғылыми жұмыстар" : "A digital library of academic journals, books, and primary sources.",
            stats: "Premium Access",
            color: "emerald"
        },
        {
            icon: FileText,
            name: language === 'ru' ? "Материалы курсов" : language === 'kk' ? "Курс материалдары" : "Course Materials",
            url: "#",
            desc: language === 'ru' ? "Конспекты лекций, слайды и задания" : language === 'kk' ? "Дәріс конспектілері, слайдтар мен тапсырмалар" : "Centralized repository for lecture notes, slides, and past exam papers.",
            stats: "Updated Daily",
            color: "rose"
        },
        {
            icon: Database,
            name: language === 'ru' ? "Национальная библиотека" : language === 'kk' ? "Ұлттық кітапхана" : "National Digital Library",
            url: "#",
            desc: language === 'ru' ? "Ресурсы национальной библиотеки Казахстана" : language === 'kk' ? "Қазақстанның ұлттық цифрлық кітапхана ресурстары" : "Direct integration with Kazakhstan's national digital library systems.",
            stats: "Public Archive",
            color: "amber"
        },
    ];

    const colors: any = {
        blue: "bg-blue-500/10 text-blue-500 border-blue-500/20",
        emerald: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
        rose: "bg-rose-500/10 text-rose-500 border-rose-500/20",
        amber: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    };

    return (
        <PageSkeleton
            title="students_library_title"
            description="students_library_desc"
            breadcrumbs={[
                { label: get("students_breadcrumb"), href: "/students" },
                { label: get("students_library_breadcrumb") },
            ]}
        >
            <div className="space-y-24">
                {/* Search & Hero Section */}
                <section className="relative -mt-8 flex flex-col items-center text-center max-w-4xl mx-auto space-y-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-4 rounded-3xl bg-primary/5 border border-primary/10 relative"
                    >
                        <div className="absolute -top-6 -right-6 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg animate-bounce">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
                            {language === 'ru' ? 'Хаб Знаний' : language === 'kk' ? 'Білім Хабы' : 'The Knowledge Hub'}
                        </h2>
                        <p className="text-muted-foreground text-lg font-light max-w-2xl mx-auto leading-relaxed">
                            {language === 'ru'
                                ? 'Ваш доступ к глобальному академическому наследию. Тысячи ресурсов доступны в один клик 24/7.'
                                : language === 'kk'
                                    ? 'Жаһандық академиялық мұраға жол. Мыңдаған ресурстар 24/7 бір рет басу арқылы қолжетімді.'
                                    : 'Access world-class academic resources, research databases, and course materials. Empowering your learning journey 24/7.'}
                        </p>
                    </motion.div>

                    <div className="w-full relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder={language === 'ru' ? 'Искать в книгах, статьях, материалах...' : 'Search books, articles, papers...'}
                            className="w-full pl-16 pr-24 py-6 rounded-3xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-lg shadow-xl focus:border-primary outline-none transition-all"
                        />
                        <button className="absolute right-3 top-1/2 -translate-y-1/2 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
                            Search
                        </button>
                    </div>
                </section>

                {/* Resource Grid */}
                <section className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {resources.map((r, i) => (
                        <motion.div
                            key={i}
                            initial="hidden" whileInView="visible" viewport={viewportSettings} variants={fadeUpVariants}
                            whileHover={{ y: -10 }}
                        >
                            <a href={r.url} className="group relative block p-8 rounded-[3rem] bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden h-full">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />

                                <div className="flex flex-col h-full relative z-10">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border ${colors[r.color]}`}>
                                        <r.icon className="w-8 h-8" />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors flex items-center gap-2">
                                        {r.name}
                                        <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </h3>

                                    <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                                        {r.desc}
                                    </p>

                                    <div className="flex items-center justify-between pt-6 border-t border-slate-50 dark:border-white/5">
                                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary">
                                            <CheckCircle2 className="w-4 h-4" />
                                            {r.stats}
                                        </div>
                                        <div className="text-primary font-bold group-hover:translate-x-2 transition-transform">
                                            <ArrowUpRight className="w-6 h-6" />
                                        </div>
                                    </div>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </section>

                {/* Study Tips / Guidelines Section */}
                <section className="pb-20">
                    <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 text-white relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                            <div className="lg:w-1/2 space-y-8">
                                <h2 className="text-4xl md:text-5xl font-black leading-tight">
                                    {language === 'ru' ? 'Библиотека 2.0' : language === 'kk' ? 'Кітапхана 2.0' : 'Digital First Library'}
                                </h2>
                                <p className="text-slate-400 text-lg leading-relaxed font-light">
                                    {language === 'ru'
                                        ? 'Мы переосмыслили библиотечный опыт. Быстрый доступ, персональные подборки и интеграция с учебным планом.'
                                        : language === 'kk'
                                            ? 'Біз кітапхана тәжірибесін жаңарттық. Жылдам қолжетімділік, жеке жинақтар және оқу жоспарымен интеграция.'
                                            : 'Our library is more than a room full of books. It is a high-tech portal designed to streamline your research and learning through seamless digital integration.'}
                                </p>
                                <div className="space-y-4">
                                    {['24/7 Off-campus access', 'Free academic licenses', 'Personalized research support'].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-primary" />
                                            <span className="text-sm font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="lg:w-1/2 relative group">
                                <div className="aspect-video rounded-[2.5rem] bg-gradient-to-tr from-primary to-purple-600 p-1">
                                    <div className="w-full h-full bg-slate-900 rounded-[2.3rem] flex items-center justify-center overflow-hidden">
                                        <img
                                            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop"
                                            alt="Modern Library"
                                            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <Download className="absolute w-16 h-16 text-white drop-shadow-2xl" />
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 p-6 rounded-3xl bg-white text-slate-900 shadow-2xl">
                                    <p className="text-xs font-black uppercase text-primary mb-1">New Arrival</p>
                                    <p className="font-bold">Library Guide 2026.pdf</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default StudentsLibrary;
