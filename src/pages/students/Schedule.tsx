import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useState } from "react";
import {
    Clock,
    Calendar,
    BookOpen,
    MapPin,
    User,
    ChevronLeft,
    ChevronRight,
    Search,
    Filter
} from "lucide-react";

const StudentsSchedule = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const [activeDay, setActiveDay] = useState(0);

    const days = [
        { en: "Monday", ru: "Понедельник", kk: "Дүйсенбі" },
        { en: "Tuesday", ru: "Вторник", kk: "Сейсенбі" },
        { en: "Wednesday", ru: "Среда", kk: "Сәрсенбі" },
        { en: "Thursday", ru: "Четверг", kk: "Бейсенбі" },
        { en: "Friday", ru: "Пятница", kk: "Жұма" }
    ];

    const schedules = [
        // Monday
        [
            { time: "08:30 – 09:50", subject: "Mathematics", prof: "Dr. Elena Volkov", room: "302A", type: "Lecture" },
            { time: "10:00 – 11:20", subject: "Computer Science", prof: "Prof. Alan Turing", room: "Lab 5", type: "Practical" },
            { time: "11:40 – 13:00", subject: "English Academic", prof: "Sarah Jenkins", room: "101", type: "Seminar" },
            { time: "14:00 – 15:20", subject: "History of Kazakhstan", prof: "Aidat Kuralov", room: "Aud. 4", type: "Lecture" },
        ],
        // Tuesday
        [
            { time: "09:00 – 10:20", subject: "Physics", prof: "Dr. Newton", room: "204", type: "Lecture" },
            { time: "10:30 – 11:50", subject: "Digital Marketing", prof: "Emma Watson", room: "Aud. 12", type: "Seminar" },
            { time: "12:30 – 13:50", subject: "Web Development", prof: "Linus Torvalds", room: "Lab 2", type: "Practical" },
        ],
        // Wednesday
        [
            { time: "08:30 – 09:50", subject: "Algorithmic Design", prof: "Kairat Isakov", room: "Lab 8", type: "Practical" },
            { time: "10:00 – 11:20", subject: "Psychology", prof: "Carl Jung", room: "305", type: "Lecture" },
            { time: "11:40 – 13:00", subject: "Data Science", prof: "Ada Lovelace", room: "Lab 5", type: "Practical" },
        ],
        // Thursday
        [
            { time: "10:00 – 11:20", subject: "Economics", prof: "Aibek Serikov", room: "Aud. 22", type: "Lecture" },
            { time: "11:40 – 13:00", subject: "Critical Thinking", prof: "Socrates", room: "Outdoor Quad", type: "Seminar" },
            { time: "14:00 – 15:20", subject: "Startup Lab", prof: "Elon Musk", room: "Innovation Hub", type: "Workshop" },
        ],
        // Friday
        [
            { time: "09:00 – 10:20", subject: "Professional Ethics", prof: "Confucius", room: "301", type: "Lecture" },
            { time: "10:30 – 11:50", subject: "Soft Skills", prof: "Dale Carnegie", room: "Seminar Room B", type: "Seminar" },
        ]
    ];

    return (
        <PageSkeleton
            title="students_schedule_title"
            description="students_schedule_desc"
            breadcrumbs={[
                { label: get("students_breadcrumb"), href: "/students" },
                { label: get("students_schedule_breadcrumb") },
            ]}
        >
            <div className="space-y-16 -mt-8">
                {/* Header Section with Navigation */}
                <section className="relative p-10 rounded-[3rem] bg-slate-900 text-white overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full" />
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-4">
                                <Clock className="w-4 h-4" />
                                {language === 'ru' ? 'Текущая неделя' : language === 'kk' ? 'Ағымдағы апта' : 'Current Week'}
                            </div>
                            <h2 className="text-4xl font-black">{language === 'ru' ? 'Ваш ритм обучения' : language === 'kk' ? 'Оқу ырғағыңыз' : 'Your Learning Rhythm'}</h2>
                        </div>
                        <div className="flex bg-white/5 p-2 rounded-2xl border border-white/10">
                            {days.map((day, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveDay(idx)}
                                    className={`px-6 py-3 rounded-xl text-sm font-bold transition-all ${activeDay === idx
                                        ? "bg-primary text-white shadow-lg"
                                        : "text-white/60 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    {day[language as keyof typeof day] || day.en}
                                </button>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Timeline and Schedule Grid */}
                <section className="grid lg:grid-cols-4 gap-12">
                    {/* Left Sidebar Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="p-8 rounded-[2rem] bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-xl">
                            <h3 className="text-xl font-bold mb-6 text-foreground">{language === 'ru' ? 'Статистика семестра' : language === 'kk' ? 'Семестр статистикасы' : 'Term Stats'}</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-xs font-black text-muted-foreground uppercase mb-2">Total Hours</p>
                                    <p className="text-3xl font-black text-primary">124h / 450h</p>
                                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full mt-2 overflow-hidden">
                                        <div className="h-full bg-primary w-[28%]" />
                                    </div>
                                </div>
                                <div className="pt-6 border-t border-slate-100 dark:border-white/5">
                                    <p className="text-xs font-black text-muted-foreground uppercase mb-2">Attendance Rate</p>
                                    <p className="text-3xl font-black text-emerald-500">92%</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 rounded-[2rem] bg-primary text-white shadow-xl shadow-primary/20 relative overflow-hidden">
                            <div className="absolute -bottom-8 -right-8 w-24 h-24 bg-white/10 blur-2xl rounded-full" />
                            <Calendar className="w-12 h-12 mb-6 opacity-40" />
                            <h4 className="text-xl font-bold mb-2">Office Hours</h4>
                            <p className="text-blue-100 text-sm mb-6">Need help? Book a consultation with your professor today.</p>
                            <a href="mailto:info@jihc.kz" className="w-full py-3 bg-white text-primary rounded-xl font-bold hover:scale-[1.02] transition-transform inline-block text-center">
                                Book Now
                            </a>
                        </div>
                    </div>

                    {/* Main Schedule List */}
                    <div className="lg:col-span-3 space-y-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeDay}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                {schedules[activeDay].map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="group bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 p-6 rounded-[2rem] flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500"
                                    >
                                        <div className="flex-shrink-0 text-center md:text-left min-w-[140px]">
                                            <div className="text-primary font-black text-lg mb-1">{item.time.split(' – ')[0]}</div>
                                            <div className="text-xs font-medium text-muted-foreground">{item.time.split(' – ')[1]}</div>
                                        </div>

                                        <div className="w-px h-12 bg-slate-200 dark:bg-white/10 hidden md:block" />

                                        <div className="flex-grow">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${item.type === 'Lecture' ? 'bg-blue-100 dark:bg-blue-500/20 text-blue-600' :
                                                    item.type === 'Practical' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600' :
                                                        'bg-amber-100 dark:bg-amber-500/20 text-amber-600'
                                                    }`}>
                                                    {item.type}
                                                </span>
                                            </div>
                                            <h4 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{item.subject}</h4>
                                            <div className="flex flex-wrap gap-6 mt-4">
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <User className="w-4 h-4 text-primary" />
                                                    {item.prof}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <MapPin className="w-4 h-4 text-primary" />
                                                    {item.room}
                                                </div>
                                            </div>
                                        </div>

                                        <button className="p-4 rounded-2xl bg-slate-100 dark:bg-white/5 text-slate-400 group-hover:bg-primary group-hover:text-white transition-all cursor-pointer">
                                            <BookOpen className="w-6 h-6" />
                                        </button>
                                    </div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default StudentsSchedule;
