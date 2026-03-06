import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { Link } from "react-router-dom";

const StudentsIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();

    const schedule = [
        {
            time: "09:00 AM",
            course: language === 'ru' ? "Макроэкономика 101" : language === 'kk' ? "Макроэкономика 101" : "Macroeconomics 101",
            prof: "Prof. Sarah Jenkins",
            location: "Hall B, Room 304",
            status: "Live",
            statusColor: "bg-green-100/80 dark:bg-green-500/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-500/30"
        },
        {
            time: "11:30 AM",
            course: language === 'ru' ? "Теория дизайна" : language === 'kk' ? "Дизайн теориясы" : "Design Theory",
            prof: "Dr. Alan Grant",
            location: "Design Studio 2",
            status: "Changed",
            statusColor: "bg-amber-100/80 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30"
        },
        {
            time: "02:00 PM",
            course: language === 'ru' ? "Высшая статистика" : language === 'kk' ? "Жоғары статистика" : "Advanced Statistics",
            prof: "Prof. Emily Chen",
            location: "Lab 401",
            status: "Upcoming",
            statusColor: "bg-slate-100/80 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-600"
        }
    ];

    const communities = [
        {
            name: language === 'ru' ? "Клуб робототехники" : language === 'kk' ? "Робототехника клубы" : "Robotics Club",
            category: language === 'ru' ? "Технологии" : language === 'kk' ? "Технология" : "Technology",
            desc: language === 'ru' ? "Создаем будущее, по одному сервоприводу за раз. Еженедельные воркшопы по ИИ." : language === 'kk' ? "Болашақты бірге құрамыз. Интеллект бойынша апталық воркшоптар." : "Building the future, one servo at a time. Weekly workshops on AI and automation.",
            members: 124,
            categoryColor: "bg-purple-500/30 border-purple-400/30",
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
        },
        {
            name: language === 'ru' ? "Дебатный клуб" : language === 'kk' ? "Дебат клубы" : "Debate Society",
            category: language === 'ru' ? "Академический" : language === 'kk' ? "Академиялық" : "Academic",
            desc: language === 'ru' ? "Оттачивайте свою риторику и обсуждайте глобальные проблемы в конкурентной среде." : language === 'kk' ? "Риториканы жетілдіріп, жаһандық мәселелерді талқылаңыз." : "Sharpen your rhetoric and discuss global issues in a competitive environment.",
            members: 85,
            categoryColor: "bg-orange-500/30 border-orange-400/30",
            image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b671?q=80&w=2070&auto=format&fit=crop"
        },
        {
            name: language === 'ru' ? "Студенческий союз" : language === 'kk' ? "Студенттер одағы" : "Intl. Student Union",
            category: language === 'ru' ? "Культурный" : language === 'kk' ? "Мәдени" : "Cultural",
            desc: language === 'ru' ? "Объединяем культуры и создаем дом вдали от дома для иностранных студентов." : language === 'kk' ? "Мәдениеттерді біріктіріп, шетелдік студенттерге жайлы орта сыйлаймыз." : "Connecting cultures and creating a home away from home for global citizens.",
            members: 210,
            categoryColor: "bg-teal-500/30 border-teal-400/30",
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
        }
    ];

    const testimonials = [
        {
            name: "Elena Rodriguez",
            role: "Economics, Class of '24",
            text: language === 'ru' ? "Ресурсы цифровой библиотеки спасли мой диплом. Доступ 24/7 к журналам - это прорыв." : language === 'kk' ? "Цифрлық кітапхана ресурстары менің дипломымды құтқарды. 24/7 қолжетімділік - үлкен мүмкіндік." : "The digital library resources saved my thesis. Having 24/7 access to international journals is a game changer.",
            image: "https://i.pravatar.cc/150?u=elena"
        },
        {
            name: "David Chen",
            role: "Computer Science, Class of '25",
            text: language === 'ru' ? "Я нашел свое сообщество в клубе робототехники. Невероятно, как колледж поддерживает нас." : language === 'kk' ? "Мен робототехника клубынан өз ортамды таптым. Колледждің қолдауы керемет." : "I found my community through the Robotics Club. It's incredible how the university supports extracurricular activities.",
            image: "https://i.pravatar.cc/150?u=david"
        },
        {
            name: "Sarah Al-Fayed",
            role: "Architecture, Class of '23",
            text: language === 'ru' ? "Портал делает все таким простым. Я могу проверить расписание и подать заявку за секунды." : language === 'kk' ? "Портал бәрін жеңілдетеді. Кестені тексеру мен өтінім беру өте жылдам." : "The portal makes everything so simple. I can check my schedule and apply for internships in seconds.",
            image: "https://i.pravatar.cc/150?u=sarah"
        }
    ];

    return (
        <PageSkeleton
            title={{
                en: "The Future of Student Life",
                ru: "Будущее студенческой жизни",
                kk: "Студенттік өмірдің болашағы"
            }}
            description={{
                en: "Personalized dashboard, AI-driven schedule, and campus network in one unified interface.",
                ru: "Персонализированная панель управления, умное расписание и общение в одном интерфейсе.",
                kk: "Жеке басқару панелі, ақылды кесте және бір интерфейстегі қарым-қатынас."
            }}
            breadcrumbs={[{ label: get("students_breadcrumb") }]}
        >
            <div className="space-y-32">
                {/* Hero Feature Area */}
                <section className="relative overflow-hidden">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2 space-y-8">
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/50 dark:bg-blue-500/10 text-primary dark:text-blue-300 text-xs font-bold tracking-wide uppercase border border-blue-100 dark:border-blue-500/20 backdrop-blur-sm"
                            >
                                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                                {language === 'ru' ? 'Весенний семестр 2026' : language === 'kk' ? 'Көктемгі семестр 2026' : 'Spring Semester 2026'}
                            </motion.div>
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white tracking-tight leading-[1.1]"
                            >
                                {language === 'ru' ? 'Инновации в' : language === 'kk' ? 'Студенттік өмір' : 'The Future of'} <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                                    {language === 'ru' ? 'студенческой жизни' : language === 'kk' ? 'инновациялары' : 'Student Life'}
                                </span>
                            </motion.h2>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-lg text-slate-600 dark:text-slate-400 max-w-lg leading-relaxed"
                            >
                                {language === 'ru'
                                    ? 'Ваш персонализированный дашборд и доступ ко всем ресурсам кампуса в одном месте.'
                                    : language === 'kk'
                                        ? 'Сіздің жеке басқару панеліңіз және кампус ресурстарына бір жерден қол жеткізу.'
                                        : 'Seamlessly integrated into your digital lifestyle. Access your personalized dashboard, AI-driven schedule, and campus network in one unified interface.'}
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="flex flex-wrap gap-4"
                            >
                                <Link to="/students/schedule" className="flex items-center gap-3 bg-primary text-white font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform shadow-xl shadow-blue-900/20">
                                    <span>{language === 'ru' ? 'Войти в портал' : language === 'kk' ? 'Порталға кіру' : 'Enter Portal'}</span>
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </Link>
                                <Link to="/infrastructure" className="flex items-center gap-3 bg-transparent text-slate-600 dark:text-slate-300 font-semibold px-8 py-4 rounded-full border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                                    <span>{language === 'ru' ? 'Тур по кампусу' : language === 'kk' ? 'Кампус туры' : 'View Tour'}</span>
                                    <span className="material-symbols-outlined">play_circle</span>
                                </Link>
                            </motion.div>
                        </div>

                        {/* Visual Portal Mockup */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.4 }}
                            className="lg:w-1/2 w-full perspective-1000"
                        >
                            <div className="relative group transition-all duration-500 hover:rotate-y-2 hover:rotate-x-2 preserve-3d">
                                <div className="absolute -inset-1 bg-gradient-to-tr from-primary via-purple-500 to-blue-400 rounded-2xl blur-xl opacity-30 group-hover:opacity-60 transition duration-1000"></div>
                                <div className="relative bg-white dark:bg-[#0f172a] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/50 shadow-2xl">
                                    <div className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center gap-4">
                                        <div className="flex gap-2">
                                            <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                                            <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                        </div>
                                        <div className="flex-1 bg-slate-200 dark:bg-slate-800 h-6 rounded-md w-1/2 opacity-50"></div>
                                    </div>
                                    <div className="p-6 grid grid-cols-3 gap-4 bg-slate-50/50 dark:bg-[#0f172a]">
                                        <div className="hidden sm:flex flex-col gap-3 col-span-1 border-r border-slate-100 dark:border-slate-800 pr-4">
                                            <div className="h-8 w-8 bg-primary rounded-lg mb-4"></div>
                                            <div className="space-y-3">
                                                <div className="h-2 w-16 bg-slate-200 dark:bg-slate-700 rounded"></div>
                                                <div className="flex items-center gap-2 p-2 bg-primary/10 rounded-lg">
                                                    <div className="w-4 h-4 bg-primary rounded-sm"></div>
                                                    <div className="w-16 h-2 bg-slate-300 dark:bg-slate-600 rounded"></div>
                                                </div>
                                                <div className="flex items-center gap-2 p-2">
                                                    <div className="w-4 h-4 bg-slate-300 dark:bg-slate-700 rounded-sm"></div>
                                                    <div className="w-16 h-2 bg-slate-200 dark:bg-slate-800 rounded"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-span-3 sm:col-span-2 space-y-4">
                                            <div className="flex justify-between items-end mb-2">
                                                <div>
                                                    <div className="text-xs text-slate-400 mb-1">Total Credits</div>
                                                    <div className="text-2xl font-bold dark:text-white">84 / 120</div>
                                                </div>
                                                <div className="text-primary text-xs font-bold">+12 this term</div>
                                            </div>
                                            <div className="h-32 w-full bg-gradient-to-b from-primary/5 to-transparent border border-primary/10 rounded-xl relative overflow-hidden">
                                                <svg className="absolute bottom-0 left-0 right-0 w-full h-20 text-primary fill-primary/20 stroke-primary" preserveAspectRatio="none" viewBox="0 0 100 100">
                                                    <path d="M0 80 C 20 70 40 90 60 50 S 80 20 100 40 V 100 H 0 Z" vector-effect="non-scaling-stroke"></path>
                                                    <path d="M0 80 C 20 70 40 90 60 50 S 80 20 100 40" fill="none" strokeWidth="2" vector-effect="non-scaling-stroke"></path>
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Schedule Preview */}
                <section>
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                            {language === 'ru' ? 'Ваше расписание' : language === 'kk' ? 'Сіздің кестеңіз' : 'Your Schedule'}
                        </h2>
                        <div className="flex gap-2 text-slate-500">
                            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined">chevron_left</span>
                            </button>
                            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors">
                                <span className="material-symbols-outlined">chevron_right</span>
                            </button>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-white/5 bg-white/60 dark:bg-white/5 backdrop-blur-2xl shadow-xl">
                        <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 blur-sm"></div>
                        <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr_120px] gap-4 p-8">
                            <div className="hidden md:contents text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                <div className="pb-4">Time</div>
                                <div className="pb-4">Course</div>
                                <div className="pb-4">Location</div>
                                <div className="pb-4 text-right">Status</div>
                            </div>
                            {schedule.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={viewportSettings}
                                    variants={fadeUpVariants}
                                    className="contents group"
                                >
                                    <div className="flex items-center text-slate-900 dark:text-white font-medium md:py-4 border-b border-slate-100 dark:border-white/5 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-500/5 transition-colors rounded-l-lg md:rounded-none pl-2">
                                        {item.time}
                                    </div>
                                    <div className="flex flex-col justify-center md:py-4 border-b border-slate-100 dark:border-white/5 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-500/5 transition-colors">
                                        <span className="font-bold text-slate-900 dark:text-white text-lg">{item.course}</span>
                                        <span className="text-sm text-slate-500">{item.prof}</span>
                                    </div>
                                    <div className="flex items-center text-slate-600 dark:text-slate-300 md:py-4 border-b border-slate-100 dark:border-white/5 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-500/5 transition-colors">
                                        <span className="material-symbols-outlined mr-2 text-sm text-primary">location_on</span>
                                        {item.location}
                                    </div>
                                    <div className="flex items-center justify-end md:py-4 border-b border-slate-100 dark:border-white/5 group-hover:bg-blue-50/50 dark:group-hover:bg-blue-500/5 transition-colors rounded-r-lg md:rounded-none pr-2">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${item.statusColor}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Communities Preview */}
                <section>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div>
                            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
                                {language === 'ru' ? 'Студенческие сообщества' : language === 'kk' ? 'Студенттік қауымдастықтар' : 'Campus Communities'}
                            </h2>
                            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
                                {language === 'ru' ? 'Найдите своих единомышленников в 40+ организациях.' : language === 'kk' ? '40-тан астам ұйымнан өз ортаңызды табыңыз.' : 'Find your people. Join over 40+ student-led organizations.'}
                            </p>
                        </div>
                        <Link to="/students/clubs" className="text-primary font-bold hover:text-primary-dark mt-4 md:mt-0 flex items-center gap-2 group">
                            {language === 'ru' ? 'Все сообщества' : language === 'kk' ? 'Барлық қауымдастықтар' : 'Explore All Communities'}
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {communities.map((club, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500"
                            >
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${club.image})` }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
                                <div className="absolute bottom-0 left-0 p-8 w-full">
                                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full backdrop-blur-md border text-white text-xs font-bold uppercase mb-4 ${club.categoryColor}`}>
                                        {club.category}
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-2 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                        {club.name}
                                    </h3>
                                    <p className="text-slate-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                                        {club.desc}
                                    </p>
                                    <div className="flex items-center gap-2 text-white font-semibold text-sm border-t border-white/20 pt-4 opacity-0 group-hover:opacity-100 transition-opacity delay-150">
                                        <span>{language === 'ru' ? `Участников: ${club.members}` : language === 'kk' ? `Мүшелері: ${club.members}` : `Join ${club.members} Members`}</span>
                                        <span className="material-symbols-outlined text-[16px]">group</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 bg-slate-50 dark:bg-white/5 rounded-3xl border border-slate-200 dark:border-white/5">
                    <div className="max-w-6xl mx-auto px-8">
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                                    {language === 'ru' ? 'Голоса студентов' : language === 'kk' ? 'Студенттер дауысы' : 'Student Voices'}
                                </h2>
                                <p className="text-slate-600 dark:text-slate-400">
                                    {language === 'ru' ? 'Узнайте о опыте ваших коллег в кампусе.' : language === 'kk' ? 'Кампустағы әріптестеріңіздің тәжірибесімен танысыңыз.' : 'Hear from your peers about their campus experience.'}
                                </p>
                            </div>
                            <div className="flex gap-2 text-slate-500">
                                <button className="size-12 flex items-center justify-center rounded-full border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors">
                                    <span className="material-symbols-outlined">arrow_back</span>
                                </button>
                                <button className="size-12 flex items-center justify-center rounded-full bg-primary text-white hover:bg-primary-dark transition-colors shadow-lg">
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {testimonials.map((t, idx) => (
                                <motion.div
                                    key={idx}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={viewportSettings}
                                    variants={fadeUpVariants}
                                    className="bg-white dark:bg-white/5 p-8 rounded-2xl border border-slate-100 dark:border-white/5 flex flex-col h-full hover:border-primary/30 transition-colors"
                                >
                                    <div className="flex items-center gap-1 text-amber-400 mb-6 text-sm">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <span key={i} className="material-symbols-outlined" style={{ fontSize: '20px', fontVariationSettings: "'FILL' 1" }}>star</span>
                                        ))}
                                    </div>
                                    <p className="text-slate-700 dark:text-slate-300 text-lg font-medium mb-8 flex-grow leading-relaxed">
                                        "{t.text}"
                                    </p>
                                    <div className="flex items-center gap-4">
                                        <div className="size-12 rounded-full bg-cover bg-center ring-2 ring-primary/20" style={{ backgroundImage: `url(${t.image})` }}></div>
                                        <div>
                                            <h5 className="font-bold text-slate-900 dark:text-white">{t.name}</h5>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">{t.role}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default StudentsIndex;
