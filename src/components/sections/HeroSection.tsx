import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Play } from "lucide-react";
import { fadeUpVariants, staggerContainer } from "@/lib/animations";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Link } from "react-router-dom";
import { useGoogleSheetsByField, useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { HeroData, StatData } from "@/lib/googleSheetsCMS";
import * as LucideIcons from "lucide-react";
import { GoogleSheetsStatus } from "@/components/ui/GoogleSheetsStatus";
import { useLanguage } from "@/hooks/useLanguage";
import { pickLocalized } from "@/lib/i18n";
import { ParticlesBackground } from "@/components/ui/ParticlesBackground";
import heroBg from "@/assets/cor4.png";

/* ── Typewriter hook ── */
const useTypewriter = (text: string, speed = 60, delay = 500) => {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i >= text.length) { clearInterval(interval); setDone(true); }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);
  return { displayed, done };
};

const HeroSection = () => {
  const { language } = useLanguage();
  const { data: heroData, loading: heroLoading, error: heroError } = useGoogleSheetsByField<HeroData>("Hero", "main");
  const { data: statsData, loading: statsLoading, error: statsError } = useGoogleSheetsData<StatData>({ sheetName: "Stats" });

  const defaultHero: HeroData = {
    field: "main",
    title: "Your Future\\nStarts Here",
    subtitle: "JIHC — a modern college delivering quality education in IT, Business, Design, and Law. Build the career you dream of with hands-on training and industry partnerships.",
    cta_primary_text: "Apply Now",
    cta_primary_link: "/admissions",
    cta_secondary_text: "Explore Programs",
    cta_secondary_link: "/specialties",
    badge_text: "Top College in Almaty — 25+ Years of Excellence",
    stats_value_1: "2500+", stats_label_1: "Students",
    stats_value_2: "15+", stats_label_2: "Programs",
    stats_value_3: "95%", stats_label_3: "Employment Rate",
  };

  const defaultStats = [
    { id: "1", value: "2500+", label: "Students", icon: "", order: "1" },
    { id: "2", value: "15+", label: "Programs", icon: "", order: "2" },
    { id: "3", value: "95%", label: "Employment Rate", icon: "Zap", order: "3" },
  ];

  const hero: HeroData = { ...defaultHero, ...(heroData && typeof heroData === "object" ? heroData : {}) };
  const stats = (statsData && statsData.length > 0 ? statsData : defaultStats)
    .sort((a, b) => parseInt(String(a.order || "0")) - parseInt(String(b.order || "0")))
    .slice(0, 3);

  const heroTitle = pickLocalized(hero as any, "title", language, defaultHero.title);
  const heroSubtitle = pickLocalized(hero as any, "subtitle", language, defaultHero.subtitle);
  const heroBadge = pickLocalized(hero as any, "badge_text", language, defaultHero.badge_text);
  const ctaPrimaryText = pickLocalized(hero as any, "cta_primary_text", language, defaultHero.cta_primary_text);
  const ctaSecondaryText = pickLocalized(hero as any, "cta_secondary_text", language, defaultHero.cta_secondary_text);

  const titleLines = (heroTitle || defaultHero.title).split("\\n").filter(Boolean);
  const fullTitle = titleLines.join(" ");
  const { displayed: typedTitle, done: typingDone } = useTypewriter(fullTitle, 50, 800);

  const getIcon = (iconName?: string) => {
    if (!iconName) return null;
    return (LucideIcons as any)[iconName] || null;
  };

  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero">
      {/* Background Image with parallax */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/65 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 z-[2]" />
        <img src={heroBg} alt="JIHC College Campus" className="w-full h-full object-cover scale-110" />
      </motion.div>

      {/* Animated particle overlay */}
      <div className="absolute inset-0 z-[4]">
        <ParticlesBackground color="120, 160, 255" particleCount={60} connectionDistance={100} speed={0.2} />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute inset-0 z-[3] overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] animate-morph"
        />
        <motion.div
          animate={{ x: [0, -60, 80, 0], y: [0, 40, -80, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-32 -right-32 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[100px] animate-morph"
          style={{ animationDelay: "4s" }}
        />
        <motion.div
          animate={{ x: [0, 40, -20, 0], y: [0, -30, 60, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-[300px] h-[300px] rounded-full bg-indigo-500/8 blur-[80px] animate-morph"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20 z-[5]" />

      {/* Content */}
      <motion.div style={{ y: contentY, opacity }} className="container relative z-10 px-4 md:px-6 py-20 md:py-32">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          {heroBadge && (
            <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white/[0.07] border border-white/[0.12] text-white/90 text-sm mb-10 backdrop-blur-md shadow-lg shadow-black/10">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="font-medium tracking-wide">{heroBadge}</span>
            </motion.div>
          )}

          {/* Main headline with typewriter effect */}
          <motion.div variants={fadeUpVariants} className="mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-[1.05] tracking-tight drop-shadow-lg">
              {typedTitle}
              {!typingDone && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-[3px] h-[0.85em] bg-blue-400 ml-1 -mb-1 rounded-full"
                />
              )}
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p variants={fadeUpVariants} className="text-xl md:text-2xl text-white/75 max-w-3xl mx-auto mb-14 leading-relaxed font-light drop-shadow-md">
            {(heroSubtitle ?? "").split("\\n").filter(Boolean).map((line, i) => (
              <span key={i}>{i > 0 && <br />}{line}</span>
            ))}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={fadeUpVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {ctaPrimaryText && (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to={hero.cta_primary_link || "/admissions"}>
                  <Button variant="cta" size="lg" className="group text-base px-10 py-7 shadow-2xl shadow-primary/40 hover:shadow-glow transition-all relative overflow-hidden">
                    <span className="relative z-10 flex items-center gap-2">
                      {ctaPrimaryText}
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </span>
                    {/* Animated glow ring */}
                    <span className="absolute inset-0 rounded-[inherit] animate-pulse bg-white/5" />
                  </Button>
                </Link>
              </motion.div>
            )}
            {ctaSecondaryText && (
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link to={hero.cta_secondary_link || "/specialties"}>
                  <Button variant="heroOutline" size="lg" className="text-base px-10 py-7 backdrop-blur-md group border-white/20 hover:border-white/40">
                    <Play className="w-5 h-5 transition-transform group-hover:scale-110" />
                    {ctaSecondaryText}
                  </Button>
                </Link>
              </motion.div>
            )}
          </motion.div>

          {/* Stats with glassmorphism styling */}
          <motion.div variants={fadeUpVariants} className="grid grid-cols-3 gap-4 md:gap-6 mt-20">
            {stats.map((stat, index) => {
              const IconComponent = getIcon(stat.icon);
              const statValue = pickLocalized(stat as any, "value", language, String((stat as any).value ?? ""));
              const statLabel = pickLocalized(stat as any, "label", language, String((stat as any).label ?? ""));
              return (
                <motion.div
                  key={stat.id || index}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="relative group cursor-default"
                >
                  {/* Glass card */}
                  <div className="rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-white/[0.1] p-6 md:p-8 hover:bg-white/[0.1] hover:border-white/[0.2] transition-all duration-300 shadow-lg shadow-black/10">
                    <div className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-white flex items-center justify-center gap-2 group-hover:text-blue-300 transition-colors drop-shadow-lg">
                      {IconComponent && <IconComponent className="w-6 h-6 text-blue-400" />}
                      <AnimatedCounter value={statValue} duration={2000} delay={index * 200} />
                    </div>
                    <div className="text-sm md:text-base text-white/60 mt-3 font-medium group-hover:text-white/80 transition-colors">{statLabel}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Google Sheets Status */}
      <GoogleSheetsStatus sheetName="Hero" data={heroData} loading={heroLoading} error={heroError || null} />
      <GoogleSheetsStatus sheetName="Stats" data={statsData} loading={statsLoading} error={statsError || null} />
    </section>
  );
};

export default HeroSection;
