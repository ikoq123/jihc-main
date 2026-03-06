import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Play,
  BookOpen,
  DollarSign,
  MapPin,
  ArrowRightCircle,
  Calendar,
  Newspaper,
  ChevronRight,
  TrendingUp,
  Award,
  Users,
  GraduationCap,
  Zap
} from "lucide-react";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { SeoHead } from "@/components/seo/SeoHead";
import { Link } from "react-router-dom";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import type { NewsData, EventData } from "@/lib/googleSheetsCMS";
import { pickLocalized } from "@/lib/i18n";
import heroBg from "@/assets/cor4.png";

const HomeHero = () => {
  const { language } = useLanguage();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={heroRef} className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background with parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <img
          src={heroBg}
          alt="Modern Campus"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="container relative z-20 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          style={{ opacity }}
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-blue-200 text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md border border-white/10">
            <GraduationCap className="w-4 h-4" />
            {language === 'ru' ? 'Ведущий колледж Алматы' : language === 'kk' ? 'Алматының үздік колледжі' : 'Empowering Future Leaders'}
          </motion.div>

          <motion.h1 variants={fadeUpVariants} className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-8">
            {language === 'ru' ? 'Твое Будущее' : language === 'kk' ? 'Сенің Болашағың' : 'Empowering Future'} <br />
            <span className="text-primary-light bg-clip-text text-transparent bg-gradient-to-r from-blue-300 to-indigo-200">
              {language === 'ru' ? 'Начинается Здесь' : language === 'kk' ? 'Осында Басталады' : 'Leaders'}
            </span>
          </motion.h1>

          <motion.p variants={fadeUpVariants} className="text-xl text-white/80 mb-12 max-w-xl leading-relaxed font-light">
            {language === 'ru'
              ? 'Присоединяйтесь к нашему сообществу, посвященному инновациям и стремлению к совершенству в высшем образовании.'
              : language === 'kk'
                ? 'Білім мен инновацияға ұмтылған біздің қауымдастыққа қосылыңыз.'
                : 'Join a diverse community dedicated to innovation, excellence, and shaping the world of tomorrow through rigorous academics.'}
          </motion.p>

          <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row gap-4">
            <Link to="/specialties">
              <Button size="lg" className="h-16 px-10 rounded-2xl bg-primary text-white font-bold text-lg hover:scale-105 transition-all shadow-2xl shadow-primary/40">
                {language === 'ru' ? 'Выбрать Программу' : language === 'kk' ? 'Бағдарламаны Таңдау' : 'Explore Programs'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/infrastructure">
              <Button size="lg" variant="outline" className="h-16 px-10 rounded-2xl border-white/30 text-white font-bold text-lg hover:bg-white/10 backdrop-blur-md">
                <Play className="mr-2 w-5 h-5 fill-white" />
                {language === 'ru' ? 'Виртуальный Тур' : language === 'kk' ? 'Виртуалды Тур' : 'Virtual Tour'}
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const QuickAccess = () => {
  const { language } = useLanguage();
  const cards = [
    {
      title: language === 'ru' ? "Найди Свою Специальность" : language === 'kk' ? "Мамандықты Тап" : "Find Your Major",
      desc: language === 'ru' ? "Откройте для себя более 15 программ обучения, востребованных на рынке." : "Discover over 15 undergraduate programs tailored to your passion.",
      icon: BookOpen,
      link: "/specialties",
      color: "blue"
    },
    {
      title: language === 'ru' ? "Стоимость и Льготы" : language === 'kk' ? "Оқу ақысы мен Жеңілдіктер" : "Tuition & Aid",
      desc: language === 'ru' ? "Узнайте о грантах, стипендиях и вариантах оплаты обучения." : "Education should be accessible. Learn about scholarships and grants.",
      icon: DollarSign,
      link: "/admissions/fees",
      color: "emerald"
    },
    {
      title: language === 'ru' ? "Посети Кампус" : language === 'kk' ? "Кампусқа Кел" : "Visit Campus",
      desc: language === 'ru' ? "Запишитесь на экскурсию и почувствуйте атмосферу колледжа." : "Experience our vibrant community first-hand. Book a student-led tour.",
      icon: MapPin,
      link: "/infrastructure",
      color: "amber"
    }
  ];

  return (
    <section className="relative z-30 -mt-16 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 dark:border-white/5 overflow-hidden relative"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${card.color}-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700`} />
              <div className={`w-16 h-16 rounded-2xl bg-${card.color}-500/10 flex items-center justify-center mb-8`}>
                <card.icon className={`w-8 h-8 text-${card.color}-500`} />
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">{card.desc}</p>
              <Link to={card.link} className="inline-flex items-center gap-2 font-black text-primary text-sm uppercase tracking-widest">
                {language === 'ru' ? 'Подробнее' : language === 'kk' ? 'Толығырақ' : 'Explore'}
                <ArrowRightCircle className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedPrograms = () => {
  const { language } = useLanguage();
  const programs = [
    {
      title: language === 'ru' ? "Web-Разработка" : language === 'kk' ? "Web-Әзірлеу" : "Web Development",
      category: "Tech",
      desc: language === 'ru' ? "Создание современных приложений с использованием передовых технологий." : "Leading-edge curriculum in software engineering and modern web technologies.",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
      color: "blue"
    },
    {
      title: language === 'ru' ? "Менеджмент" : language === 'kk' ? "Менеджмент" : "Business Admin",
      category: "Business",
      desc: language === 'ru' ? "Подготовка лидеров для глобальной экономики с акцентом на инновации." : "Prepare for leadership roles in the global economy with a focus on innovation.",
      image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
      color: "purple"
    },
    {
      title: language === 'ru' ? "Графический Дизайн" : language === 'kk' ? "Графикалық Дизайн" : "Graphic Design",
      category: "Arts",
      desc: language === 'ru' ? "Раскройте свой творческий потенциал в цифровой и традиционной среде." : "Master visual communication through branding, UX UI design, and digital art.",
      image: "https://images.unsplash.com/photo-1572044162444-ad60f128bde2?q=80&w=2070&auto=format&fit=crop",
      color: "rose"
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              {language === 'ru' ? 'Популярные Направления' : language === 'kk' ? 'Танымал Бағыттар' : 'Featured Programs'}
            </h2>
            <p className="text-muted-foreground text-lg">{language === 'ru' ? 'Изучите наши самые востребованные программы обучения.' : 'Explore our most popular fields of study.'}</p>
          </div>
          <Link to="/specialties" className="group flex items-center gap-2 font-bold text-primary">
            {language === 'ru' ? 'Смотреть все' : language === 'kk' ? 'Барлығын көру' : 'View all programs'}
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {programs.map((prog, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white dark:bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="h-64 relative overflow-hidden">
                <img src={prog.image} alt={prog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className={`absolute bottom-0 left-0 bg-${prog.color}-500 px-4 py-2 text-white text-[10px] font-black uppercase tracking-widest rounded-tr-3xl`}>
                  {prog.category}
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-black mb-4 group-hover:text-primary transition-colors">{prog.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8 line-clamp-2">{prog.desc}</p>
                <Link to="/specialties" className="font-bold text-primary flex items-center gap-2">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExcellenceStats = () => {
  const { language } = useLanguage();
  const stats = [
    { value: "95%", label: language === 'ru' ? 'Трудоустройство' : 'Employment Rate', icon: Zap },
    { value: "12:1", label: language === 'ru' ? 'Студент-Преподаватель' : 'Student-Ratio', icon: Users },
    { value: "25+", label: language === 'ru' ? 'Лет Опыта' : 'Years Excellence', icon: Award },
    { value: "15+", label: language === 'ru' ? 'Программ' : 'Programs', icon: BookOpen },
  ];

  return (
    <section className="py-24 border-y border-slate-100 dark:border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-primary font-black uppercase tracking-[0.2em] text-sm">JIHC At a Glance</span>
          <h2 className="text-4xl font-black mt-4">{language === 'ru' ? 'Цифры, которыми мы гордимся' : 'Excellence by the Numbers'}</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all text-primary">
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-5xl font-black mb-2">{stat.value}</div>
              <div className="text-muted-foreground font-medium uppercase tracking-wider text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsEvents = () => {
  const { language } = useLanguage();
  const { data: news = [] } = useGoogleSheetsData<NewsData>({ sheetName: "News" });
  const { data: events = [] } = useGoogleSheetsData<EventData>({ sheetName: "Calendar" });

  const sortedNews = [...news]
    .sort((a, b) => new Date(b.date || "").getTime() - new Date(a.date || "").getTime())
    .slice(0, 2);

  const sortedEvents = [...events]
    .sort((a, b) => new Date(a.date_start || "").getTime() - new Date(b.date_start || "").getTime())
    .filter(e => new Date(e.date_start || "").getTime() > Date.now())
    .slice(0, 3);

  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Events Column */}
          <div className="space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black">{language === 'ru' ? 'Предстоящие События' : 'Upcoming Events'}</h2>
              <Link to="/calendar" className="text-primary font-bold hover:underline">View Calendar</Link>
            </div>

            <div className="space-y-6">
              {sortedEvents.map((event, idx) => {
                const date = new Date(event.date_start || "");
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="flex gap-6 group cursor-pointer bg-slate-50 dark:bg-white/5 p-6 rounded-3xl hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-white/10"
                  >
                    <div className="flex flex-col items-center justify-center w-20 h-20 rounded-2xl bg-white dark:bg-slate-900 shadow-sm border border-slate-100 dark:border-white/5">
                      <span className="text-[10px] font-black uppercase text-primary">{date.toLocaleString('en', { month: 'short' })}</span>
                      <span className="text-3xl font-black">{date.getDate()}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold group-hover:text-primary transition-colors mb-2">
                        {pickLocalized(event, "title", language, "")}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground font-medium">
                        <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-primary" /> {event.location || "Main Hall"}</span>
                        <span>• 10:00 AM</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* News Column */}
          <div className="space-y-12">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-black">{language === 'ru' ? 'Последние Новости' : 'Latest News'}</h2>
              <Link to="/news" className="text-primary font-bold hover:underline">Newsroom</Link>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {sortedNews.map((item, idx) => (
                <Link to={`/news/${item.id}`} key={idx}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="group flex flex-col md:flex-row gap-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-white/5 p-4 rounded-[2rem] hover:shadow-2xl hover:border-primary/20 transition-all duration-500"
                  >
                    <div className="w-full md:w-56 h-48 rounded-2xl overflow-hidden shrink-0">
                      <img
                        src={item.image_url || "https://images.unsplash.com/photo-1523050853063-bd8012fec002?q=80&w=2070&auto=format&fit=crop"}
                        alt="News"
                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                      />
                    </div>
                    <div className="py-4">
                      <span className="text-xs font-black text-primary uppercase tracking-widest mb-3 block">Campus Update</span>
                      <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {pickLocalized(item, "title", language, "")}
                      </h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                        {pickLocalized(item, "excerpt", language, "")}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Index = () => {
  const { get } = useCopy();

  return (
    <>
      <SeoHead
        title={get("seo_index_title")}
        description={get("seo_index_description")}
      />

      <HomeHero />
      <QuickAccess />
      <ExcellenceStats />
      <FeaturedPrograms />
      <NewsEvents />

      {/* Visual Interlude */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="relative h-[600px] rounded-[4rem] overflow-hidden group shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              alt="Campus Life"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-20 left-20 right-20 text-center text-white">
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Beyond Education — <br /> Discover Your True Self</h2>
              <Link to="/infrastructure">
                <Button size="lg" className="h-16 px-12 rounded-full bg-white text-slate-900 font-bold text-lg hover:scale-105 transition-all">
                  Join Our Community
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
