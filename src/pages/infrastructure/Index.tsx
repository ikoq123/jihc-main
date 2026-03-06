import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { InfrastructureData } from "@/lib/googleSheetsCMS";
import {
    Library,
    FlaskConical,
    Dumbbell,
    Utensils,
    Monitor,
    Building,
    ArrowRight,
    Plus,
    Minus,
    MoveRight
} from "lucide-react";
import { Link } from "react-router-dom";
import { ShimmerCard } from "@/components/ui/ShimmerCard";

const InfrastructureIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: facilities, loading } = useGoogleSheetsData<InfrastructureData>({ sheetName: "Infrastructure" });

    return (
        <PageSkeleton
            title="infra_title"
            description="infra_desc"
            breadcrumbs={[{ label: get("infra_breadcrumb") }]}
        >
            {/* Interactive Map Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <div className="w-12 h-1 bg-primary rounded-full"></div>
                        <h2 className="text-4xl font-bold text-foreground tracking-tight">
                            {language === "ru" ? "Навигация по кампусу" : language === "kk" ? "Кампус бойынша навигация" : "Navigate the Campus"}
                        </h2>
                        <p className="text-muted-foreground text-lg font-light leading-relaxed">
                            {language === "ru"
                                ? "Наш кампус — это живая экосистема. Здесь созданы все условия для вашего обучения и развития."
                                : language === "kk"
                                    ? "Біздің кампус — бұл тірі экожүйе. Мұнда сіздің оқуыңыз бен дамуыңыз үшін барлық жағдайлар жасалған."
                                    : "Our campus is a living ecosystem. From the classrooms to the research labs, everything is designed for your success."}
                        </p>
                        <div className="flex flex-col gap-4 mt-4">
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-sm border border-border hover:border-primary/30 transition-colors cursor-pointer group">
                                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Library className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">{language === "ru" ? "Библиотеки" : language === "kk" ? "Кітапханалар" : "Libraries"}</h4>
                                    <p className="text-sm text-muted-foreground">{language === "ru" ? "Открыты 24/7" : language === "kk" ? "24/7 ашық" : "Open 24/7"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-sm border border-border hover:border-primary/30 transition-colors cursor-pointer group">
                                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    <FlaskConical className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">{language === "ru" ? "Лаборатории" : language === "kk" ? "Зертханалар" : "Labs"}</h4>
                                    <p className="text-sm text-muted-foreground">{language === "ru" ? "Доступ к инновациям" : language === "kk" ? "Инновацияларға қолжетімділік" : "Innovation access"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-card shadow-sm border border-border hover:border-primary/30 transition-colors cursor-pointer group">
                                <div className="size-10 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                    <Dumbbell className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">{language === "ru" ? "Спорт" : language === "kk" ? "Спорт" : "Recreation"}</h4>
                                    <p className="text-sm text-muted-foreground">{language === "ru" ? "Тренажерные залы" : language === "kk" ? "Жаттығу залдары" : "Gyms & courts"}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="lg:col-span-8 relative">
                        <div className="relative w-full aspect-[4/3] lg:aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border bg-card">
                            <img
                                alt="Campus Map"
                                className="w-full h-full object-cover"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOViz_7lmc_I8v7ZFnCW2fhqe9cVWkRro0Q7ARg6m22SQRSFz_X7SEKT-LEq_2dfGhoDj3BKw9DUIdXxo12rua5lAXCe8nf5JbvyPEs0AGTshLkAe792b7sqkwrbT0reiYhiax9zgQ_ebN4B_XYvSV6zXjuuBJ7KV8OrmXW4n9h9vhQt1c8QWlK3lbTa8-bPr-SN0AAJc4-VwqiM-8eWLblREeaIrxiNgz5zYZksSyMu7SZrPDfu9v7DhTHv_SXzWDG91hjx9YIG7Y"
                            />
                            <div className="absolute top-1/3 left-1/4 group cursor-pointer">
                                <div className="relative flex items-center justify-center size-8">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full size-4 bg-primary border-2 border-white"></span>
                                </div>
                                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-card px-3 py-1 rounded shadow-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    Main Building
                                </div>
                            </div>
                            <div className="absolute top-1/2 right-1/3 group cursor-pointer">
                                <div className="relative flex items-center justify-center size-8">
                                    <span className="relative inline-flex rounded-full size-4 bg-primary border-2 border-white"></span>
                                </div>
                                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 bg-card px-3 py-1 rounded shadow-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                    Sports Center
                                </div>
                            </div>
                            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                                <button className="size-10 bg-card rounded-lg shadow-lg flex items-center justify-center text-foreground hover:bg-muted transition-colors">
                                    <Plus className="w-5 h-5" />
                                </button>
                                <button className="size-10 bg-card rounded-lg shadow-lg flex items-center justify-center text-foreground hover:bg-muted transition-colors">
                                    <Minus className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="absolute -z-10 top-10 -right-10 size-64 bg-primary/5 rounded-full blur-3xl"></div>
                        <div className="absolute -z-10 -bottom-10 -left-10 size-64 bg-primary/10 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </section>

            {/* Facilities Grid Section */}
            <section className="py-24 bg-muted/30 -mx-4 md:-mx-6 lg:-mx-12 px-4 md:px-6 lg:px-12">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-4xl font-bold text-foreground tracking-tight mb-4">{language === "ru" ? "Удобства мирового уровня" : language === "kk" ? "Әлемдік деңгейдегі нысандар" : "World-Class Facilities"}</h2>
                            <p className="text-muted-foreground text-lg font-light">
                                {language === "ru"
                                    ? "Наши пространства созданы для вдохновения. От тихих уголков для учебы до высокотехнологичных лабораторий."
                                    : language === "kk"
                                        ? "Біздің кеңістіктеріміз шабыттандыру үшін жасалған. Оқуға арналған тыныш бұрыштардан бастап жоғары технологиялық зертханаларға дейін."
                                        : "Designed to inspire. From quiet study nooks to collaborative high-tech environments."}
                            </p>
                        </div>
                        <Link to="/infrastructure" className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                            {language === "ru" ? "Все объекты" : language === "kk" ? "Барлық нысандар" : "View All Facilities"} <MoveRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {loading ? (
                        <ShimmerCard variant="default" count={3} />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
                            {facilities.map((f, i) => {
                                const name = pickLocalized(f, "name", language, "");
                                const desc = pickLocalized(f, "description", language, "");
                                const features = f.features ? f.features.split(",") : [];
                                const isLarge = i % 3 === 0;

                                return (
                                    <motion.div
                                        key={f.id || i}
                                        initial="hidden" whileInView="visible" viewport={viewportSettings} variants={cardVariants}
                                        className={`facility-card relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm ${isLarge ? "lg:col-span-2" : ""}`}
                                    >
                                        <Link to={`/infrastructure/${f.id}`} className="block h-full">
                                            {f.image_url ? (
                                                <img
                                                    alt={name}
                                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                    src={f.image_url}
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                                                    <Building className="w-12 h-12 text-primary/40" />
                                                </div>
                                            )}
                                            <div className="card-overlay absolute inset-0"></div>
                                            <div className="absolute bottom-0 left-0 w-full p-8 text-white z-10 flex flex-col justify-end h-full">
                                                <h3 className={`${isLarge ? "text-3xl" : "text-2xl"} font-bold mb-2`}>{name}</h3>
                                                <p className="text-white/80 font-light mb-4 line-clamp-2">{desc}</p>
                                                <div className="reveal-content flex flex-wrap gap-4 pt-4 border-t border-white/20">
                                                    {features.slice(0, 3).map((feat, idx) => (
                                                        <div key={idx} className="flex items-center gap-2 text-sm font-medium">
                                                            <div className="size-1.5 rounded-full bg-primary" /> {feat.trim()}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.div>
                                );
                            })}

                            {/* Fallback items if none in CMS */}
                            {!facilities.length && (
                                <>
                                    <div className="facility-card relative group rounded-2xl overflow-hidden cursor-pointer lg:col-span-2 shadow-sm">
                                        <img alt="Library" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWIy3pYEcKPjaH3n6JS-MtwSAR3BrSQtTnTAQJLjTlxfMLyexuYGscbOIDgfnBMliy_OZGhXaJH-Oy5qmZiH6YeqVRYaATRqZfiSwl7xMPM89u_jD5nV_c3pYu-S5853d0vI7CthLsW1ucwlYRl4G1lEauHRqSKbLUgNGfD9pIRa6-cyqU3DZlz_ftZlhNRaykaN3Ln4NOaz9GsCqQYST0y2pWO7MGGmYKsKUFAn5yBmzxVN06WPDfv4mV3zZRGdg_3UImweeKc3_r" />
                                        <div className="card-overlay absolute inset-0"></div>
                                        <div className="absolute bottom-0 left-0 w-full p-8 text-white z-10 flex flex-col justify-end h-full">
                                            <h3 className="text-3xl font-bold mb-2">Main Library</h3>
                                            <p className="text-white/80 font-light mb-4">A sanctuary for knowledge with over 50k volumes.</p>
                                            <div className="reveal-content flex flex-wrap gap-4 pt-4 border-t border-white/20">
                                                <div className="flex items-center gap-2 text-sm font-medium">Open 24/7</div>
                                                <div className="flex items-center gap-2 text-sm font-medium">Study Zones</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="facility-card relative group rounded-2xl overflow-hidden cursor-pointer shadow-sm">
                                        <img alt="Science Hub" className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASE8Y90yURZGy_g6VdsenV8CHIkDKrB-D7lSuBqBCV1TVxkUMi_6qdLypvdnz297NVAVku6RLJQb0CsOfXUcEO6lN6Yhf01enq_E8pae0U7nEAZXtX7ytuUu-VHFfg-q-iqL1w1Go-WJouZ3iiM8Od50cM2phLlh3ZH4P7blgfyv-SZSIfkOv1PssYXESiMdHsorXUCX_J8YZaNDUZyC7zsk0-XqnyaSRZ8ocxMWXml9LCtft4kYupeBM9KzxOZMnGOhHAPhVcmKoo" />
                                        <div className="card-overlay absolute inset-0"></div>
                                        <div className="absolute bottom-0 left-0 w-full p-8 text-white z-10 flex flex-col justify-end h-full">
                                            <h3 className="text-2xl font-bold mb-2">IT Labs</h3>
                                            <div className="reveal-content pt-4 border-t border-white/20 text-sm">Modern hardware and high-speed network.</div>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </section>

            {/* Photography Interlude */}
            <section className="py-24">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
                    <div className="lg:w-1/2 order-2 lg:order-1 relative">
                        <div className="absolute -top-5 -left-5 w-24 h-24 bg-primary/20 rounded-lg -z-0"></div>
                        <img alt="Student Life" className="rounded-lg shadow-xl relative z-10 w-full object-cover aspect-[4/5]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB1YSm3J54LkkoKbxL16-UdFpPEZoG1_AwiDjPcoRi2VHCETU0l8zApT1v80y3KojKSHOBXtcnu6oOf50if4i1-li4hGHAZInrYlCJR5LO7D-u4aDSNPap6m5fmnL9oB1cyu8kCAi9o27bbsK5ifeViuMXj366xBZv_B_-LoZ_L8KSeGX_lXO3rpj2OmGQSwislFnmfgJd6_LAjCPK4x7DCXLBODS24xg4l5WRuCxnjlAG4P9fDab6RQBKuiSIeVbMJziPty4kAjyV" />
                        <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-card p-6 rounded-lg shadow-lg z-20 hidden md:flex flex-col justify-center border border-border">
                            <span className="text-4xl font-black text-primary mb-1">98%</span>
                            <span className="text-sm font-medium text-muted-foreground">{language === "ru" ? "Удовлетворенность студентов" : language === "kk" ? "Студенттердің ризашылығы" : "Student Satisfaction"}</span>
                        </div>
                    </div>
                    <div className="lg:w-1/2 order-1 lg:order-2 flex flex-col gap-8">
                        <h2 className="text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                            {language === "ru" ? "Пространства, которые" : language === "kk" ? "Бізді біріктіретін" : "Spaces that"} <br /> <span className="text-primary">{language === "ru" ? "объединяют нас." : language === "kk" ? "кеңістіктер." : "Connect Us."}</span>
                        </h2>
                        <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
                            <p>
                                {language === "ru"
                                    ? "Архитектура колледжа — это не только здания, но и пространства между ними. Наши холлы и зоны отдыха созданы для общения и новых идей."
                                    : language === "kk"
                                        ? "Колледж архитектурасы — бұл тек ғимараттар ғана емес, сонымен қатар олардың арасындағы кеңістіктер. Біздің холлдарымыз бен демалыс аймақтарымыз араласу мен жаңа идеялар үшін жасалған."
                                        : "College architecture isn't just about buildings; it's about the spaces in between. Our halls and common rooms are designed to facilitate collaboration."}
                            </p>
                        </div>
                        <div className="flex gap-8 pt-4">
                            <div>
                                <h4 className="text-3xl font-bold text-foreground">100%</h4>
                                <span className="text-sm text-muted-foreground uppercase tracking-wider">{language === "ru" ? "Безопасность" : language === "kk" ? "Қауіпсіздік" : "Security"}</span>
                            </div>
                            <div>
                                <h4 className="text-3xl font-bold text-foreground">50+</h4>
                                <span className="text-sm text-muted-foreground uppercase tracking-wider">{language === "ru" ? "Зон отдыха" : language === "kk" ? "Демалыс аймақтары" : "Student Hubs"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24">
                <div className="relative rounded-3xl overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900">
                        <img alt="Aerial view" className="w-full h-full object-cover opacity-40 mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQwE8P8KhPSkTLH4FAvyypQWhe7A3vUwdl_Qq-NlZ6h8Tm1ZTrg0T-mj1b1r9abfXev-KdjVvTRO561uOYCyKGypoItjx_JhHiOk-gJ9l6GEMKn3QYZHf73LricHL2vU05p1bfEp5Sn08BUB53CcNcuFWqQTtpW-_T1UCF52ydNjB8K9YpOdppsoAi4Ep9P3mWHtRgj_8WlNaH7yy8dxgBcjWbFq1if_PjO0j2Qbi5BIrgO5r0335OVXfmfIUV97MRQwsa3B04DKiD" />
                    </div>
                    <div className="relative z-10 px-6 py-24 md:px-20 md:py-32 flex flex-col items-center text-center text-white">
                        <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                            {language === "ru" ? "Увидьте это сами." : language === "kk" ? "Өз көзіңізбен көріңіз." : "See it for yourself."}
                        </h2>
                        <p className="text-white/80 text-lg md:text-xl font-light max-w-2xl mb-10 leading-relaxed">
                            {language === "ru"
                                ? "Фотографии передают лишь часть истории. Приходите к нам и почувствуйте атмосферу JIHC."
                                : language === "kk"
                                    ? "Фотосуреттер тарихтың бір бөлігін ғана көрсетеді. Бізге келіп, JIHC атмосферасын сезініңіз."
                                    : "Pictures can only tell half the story. Walk the grounds, feel the energy, and envision your future here."}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                            <Link to="/college/contacts" className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg transition-all shadow-lg transform hover:-translate-y-1 inline-block">
                                {language === "ru" ? "Запланировать визит" : language === "kk" ? "Келуді жоспарлау" : "Schedule a Visit"}
                            </Link>
                            <Link to="/college/contacts" className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-bold rounded-lg transition-all inline-block">
                                {language === "ru" ? "Виртуальный тур" : language === "kk" ? "Виртуалды тур" : "Virtual Tour"}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </PageSkeleton>
    );
};

export default InfrastructureIndex;
