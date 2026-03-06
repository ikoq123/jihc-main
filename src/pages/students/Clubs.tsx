import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { staggerContainer, fadeUpVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import {
    Users,
    ArrowRight,
    MessageSquare,
    Calendar,
    Trophy,
    Activity,
    Search,
    Filter,
    Plus
} from "lucide-react";
import { Link } from "react-router-dom";

const StudentsClubs = () => {
    const { get } = useCopy();
    const { language } = useLanguage();

    const clubs = [
        {
            name: language === 'ru' ? "Клуб робототехники" : language === 'kk' ? "Робототехника клубы" : "Robotics Club",
            category: "Technology",
            desc: language === 'ru' ? "Проектирование и создание автономных систем. От дронов до человекоподобных роботов." : language === 'kk' ? "Автономды жүйелерді жобалау. Дрондар мен роботтарды құрастыру." : "Designing and building autonomous systems. From racing drones to humanoid robots.",
            members: 124,
            events: 12,
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
            accent: "blue"
        },
        {
            name: language === 'ru' ? "Студия дизайна" : language === 'kk' ? "Дизайн студиясы" : "Design Studio",
            category: "Arts",
            desc: language === 'ru' ? "Пространство для творческих умов. Графический дизайн, UI/UX и цифровая иллюстрация." : language === 'kk' ? "Шығармашылық орта. Графикалық дизайн, UI/UX және иллюстрация." : "A collaborative space for creative minds. Graphic design, UI/UX, and digital illustration.",
            members: 85,
            events: 8,
            image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop",
            accent: "rose"
        },
        {
            name: language === 'ru' ? "Дебатный клуб" : language === 'kk' ? "Дебат клубы" : "Debate Society",
            category: "Academic",
            desc: language === 'ru' ? "Развивайте навыки публичных выступлений и критического мышления. Участие в турнирах." : language === 'kk' ? "Көпшілік алдында сөйлеуді үйрену. Түрлі турнирлерге қатысу." : "Master public speaking and critical thinking. Participate in national and international tournaments.",
            members: 64,
            events: 15,
            image: "https://images.unsplash.com/photo-1524178232363-1fb28f74b671?q=80&w=2070&auto=format&fit=crop",
            accent: "emerald"
        },
        {
            name: language === 'ru' ? "Спортивный альянс" : language === 'kk' ? "Спорттық альянс" : "Sports Alliance",
            category: "Athletics",
            desc: language === 'ru' ? "Командные виды спорта, фитнес-челленджи и ежегодная спартакиада колледжа." : language === 'kk' ? "Командалық спорт түрлері, фитнес жарыстары және жыл сайынғы спартакиада." : "Team sports, fitness challenges, and the annual college athletic games.",
            members: 210,
            events: 20,
            image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop",
            accent: "amber"
        },
        {
            name: language === 'ru' ? "Музыкальный ансамбль" : language === 'kk' ? "Музыкалық ансамбль" : "Music Ensemble",
            category: "Culture",
            desc: language === 'ru' ? "От классики до современного рока. Репетиции, концерты и студийная запись." : language === 'kk' ? "Классикадан рокқа дейін. Репетициялар, концерттер мен жазбалар." : "From classical strings to contemporary rock. Rehearsals, live performances, and recording sessions.",
            members: 42,
            events: 6,
            image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=2070&auto=format&fit=crop",
            accent: "violet"
        },
        {
            name: language === 'ru' ? "Эко-Волонтеры" : language === 'kk' ? "Эко-еріктілер" : "Eco-Volunteers",
            category: "Social",
            desc: language === 'ru' ? "Озеленение кампуса и экологические инициативы. Сделаем наш мир чище вместе." : language === 'kk' ? "Кампусты көгалдандыру және экологиялық бастамалар. Жерді бірге сақтайық." : "Campus sustainability and green initiatives. Making our community eco-friendly.",
            members: 156,
            events: 25,
            image: "https://images.unsplash.com/photo-1542601906990-b4d3fb773b09?q=80&w=2013&auto=format&fit=crop",
            accent: "teal"
        }
    ];

    const accentColors: any = {
        blue: "from-blue-500/20 to-blue-500/0 text-blue-500 border-blue-500/30",
        rose: "from-rose-500/20 to-rose-500/0 text-rose-500 border-rose-500/30",
        emerald: "from-emerald-500/20 to-emerald-500/0 text-emerald-500 border-emerald-500/30",
        amber: "from-amber-500/20 to-amber-500/0 text-amber-500 border-amber-500/30",
        violet: "from-violet-500/20 to-violet-500/0 text-violet-500 border-violet-500/30",
        teal: "from-teal-500/20 to-teal-500/0 text-teal-500 border-teal-500/30"
    };

    return (
        <PageSkeleton
            title="students_clubs_title"
            description="students_clubs_desc"
            breadcrumbs={[
                { label: get("students_breadcrumb"), href: "/students" },
                { label: get("students_clubs_breadcrumb") },
            ]}
        >
            <div className="space-y-24">
                {/* Clubs Hero / Top Action Header */}
                <section className="relative -mt-8 flex flex-col md:flex-row items-center justify-between gap-12 p-12 rounded-[3.5rem] bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                    <div className="relative z-10 max-w-xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                            <Plus className="w-4 h-4" />
                            {language === 'ru' ? 'Активный набор' : language === 'kk' ? 'Қабылдау жүріп жатыр' : 'Join a Community'}
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
                            {language === 'ru' ? 'Найдите свое' : language === 'kk' ? 'Өз ортаңызды' : 'Find Your'} <br />
                            <span className="text-primary">{language === 'ru' ? 'призвание' : language === 'kk' ? 'табыңыз' : 'Passion'}</span>
                        </h2>
                        <p className="text-muted-foreground text-lg font-light leading-relaxed">
                            {language === 'ru'
                                ? 'Более 40 студенческих клубов ждут вас. От технологий до волонтерства - найдите сообщество по душе.'
                                : language === 'kk'
                                    ? '40-тан астам студенттік клуб сізді күтуде. Технологиядан волонтерлыққа дейін өз ортаңызды табыңыз.'
                                    : 'Academic, cultural, or athletic — we have societies for every interest. Network, lead, and grow outside the classroom.'}
                        </p>
                    </div>
                    <div className="relative z-10 grid grid-cols-2 gap-4">
                        <div className="p-8 rounded-[2.5rem] bg-white dark:bg-white/10 shadow-xl border border-slate-100 dark:border-white/10 text-center">
                            <Trophy className="w-10 h-10 text-amber-500 mx-auto mb-4" />
                            <p className="text-3xl font-black">15+</p>
                            <p className="text-xs font-bold text-muted-foreground uppercase mt-1">Awards</p>
                        </div>
                        <div className="p-8 rounded-[2.5rem] bg-primary text-white shadow-xl shadow-primary/20 text-center">
                            <Users className="w-10 h-10 mx-auto mb-4" />
                            <p className="text-3xl font-black">5K+</p>
                            <p className="text-xs font-bold text-blue-100 uppercase mt-1">Members</p>
                        </div>
                    </div>
                </section>

                {/* Clubs Grid */}
                <section>
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex gap-4">
                            <button className="px-6 py-2 rounded-full bg-primary text-white font-bold text-sm">All</button>
                            <button className="px-6 py-2 rounded-full bg-slate-100 dark:bg-white/5 text-muted-foreground font-bold text-sm hover:bg-slate-200 transition-colors">Academic</button>
                            <button className="px-6 py-2 rounded-full bg-slate-100 dark:bg-white/5 text-muted-foreground font-bold text-sm hover:bg-slate-200 transition-colors">Tech</button>
                        </div>
                        <div className="relative hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search clubs..."
                                className="pl-12 pr-6 py-3 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 text-sm focus:border-primary outline-none transition-all w-64"
                            />
                        </div>
                    </div>

                    <motion.div
                        initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {clubs.map((club, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeUpVariants}
                                whileHover={{ y: -10 }}
                                className="group bg-card rounded-[2.5rem] overflow-hidden border border-border/50 shadow-xl hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500"
                            >
                                <div className="h-56 relative overflow-hidden">
                                    <img
                                        src={club.image}
                                        alt={club.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-60" />
                                    <div className="absolute bottom-6 left-6 flex items-center gap-2">
                                        <div className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest">
                                            {club.category}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">{club.name}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-2">{club.desc}</p>

                                    <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-100 dark:border-white/5 mb-6">
                                        <div>
                                            <p className="text-[10px] font-black text-muted-foreground uppercase opacity-60">Members</p>
                                            <p className="text-xl font-black text-foreground">{club.members}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-muted-foreground uppercase opacity-60">Events/mo</p>
                                            <p className="text-xl font-black text-foreground">{club.events}</p>
                                        </div>
                                    </div>

                                    <Link to="/college/contacts" className="w-full flex items-center justify-center gap-2 py-4 bg-slate-100 dark:bg-white/5 rounded-2xl font-bold text-sm group-hover:bg-primary group-hover:text-white transition-all">
                                        {language === 'ru' ? 'Присоединиться' : language === 'kk' ? 'Қосылу' : 'Join Club'}
                                        <ArrowRight className="w-4 h-4 mt-0.5" />
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* Final CTA */}
                <section className="pb-20">
                    <div className="p-12 md:p-20 rounded-[4rem] bg-primary text-white text-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full -mr-48 -mt-48" />
                        <Activity className="w-16 h-16 mx-auto mb-8 opacity-40 animate-pulse text-white" />
                        <h2 className="text-4xl md:text-6xl font-black mb-6">Create Your Own Club</h2>
                        <p className="text-blue-100 text-xl font-light mb-12 max-w-2xl mx-auto">
                            Can't find what you're looking for? Start a new society and build your own community. We provide the resources and support.
                        </p>
                        <Link to="/college/contacts" className="px-12 py-5 bg-white text-primary rounded-[2rem] font-black text-lg hover:scale-105 transition-transform shadow-2xl inline-block">
                            Register a Club
                        </Link>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default StudentsClubs;
