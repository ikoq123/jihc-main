import { SeoHead } from "@/components/seo/SeoHead";
import { useLanguage } from "@/hooks/useLanguage";
import { useCopy } from "@/hooks/useCopy";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/cor4.png";

interface Breadcrumb {
    label: string;
    href?: string;
}

type Translatable = string | { en: string; ru: string; kk: string };

interface PageSkeletonProps {
    title: Translatable;
    description: Translatable;
    breadcrumbs?: Breadcrumb[];
    children?: React.ReactNode;
}

/**
 * Premium page skeleton with floating geometric shapes, gradient overlays,
 * and diagonal bottom clip for visual depth.
 */
const PageSkeleton = ({ title, description, breadcrumbs, children }: PageSkeletonProps) => {
    const { language } = useLanguage();
    const { get } = useCopy();

    const resolve = (v: Translatable): string =>
        typeof v === "string" ? get(v) : (v[language] || v.en);

    const t = resolve(title);
    const d = resolve(description);

    return (
        <>
            <SeoHead title={`${t} — JIHC`} description={d} />

            {/* Premium Hero Banner */}
            <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-28 overflow-hidden">
                {/* Background image */}
                <img
                    src={heroBg}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover scale-105"
                />
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[hsl(222,47%,6%)]/90 via-[hsl(220,60%,10%)]/85 to-[hsl(217,60%,18%)]/80" />

                {/* Grid pattern */}
                <div className="absolute inset-0 grid-pattern opacity-15" />

                {/* Floating geometric shapes */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {/* Orbiting dot */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/4 right-1/4"
                    >
                        <div className="w-3 h-3 bg-blue-400/30 rounded-full blur-[2px]" style={{ transform: "translateX(80px)" }} />
                    </motion.div>

                    {/* Morphing blob 1 */}
                    <motion.div
                        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-20 -right-20 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] animate-morph"
                    />

                    {/* Morphing blob 2 */}
                    <motion.div
                        animate={{ x: [0, -30, 40, 0], y: [0, 20, -40, 0] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -bottom-20 -left-20 w-[250px] h-[250px] bg-indigo-500/8 rounded-full blur-[60px] animate-morph"
                        style={{ animationDelay: "3s" }}
                    />

                    {/* Diagonal line decorations */}
                    <div className="absolute top-0 right-0 w-px h-48 bg-gradient-to-b from-white/10 to-transparent rotate-12 origin-top-right" />
                    <div className="absolute top-12 right-16 w-px h-32 bg-gradient-to-b from-white/5 to-transparent rotate-12 origin-top-right" />
                </div>

                {/* Content */}
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    {/* Breadcrumbs */}
                    {breadcrumbs && breadcrumbs.length > 0 && (
                        <motion.nav
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex items-center gap-2 text-sm text-white/50 mb-8"
                            aria-label="Breadcrumb"
                        >
                            <Link to="/" className="hover:text-white transition-colors duration-200 flex items-center gap-1">
                                {get("breadcrumb_home")}
                            </Link>
                            {breadcrumbs.map((crumb, i) => (
                                <span key={i} className="flex items-center gap-2">
                                    <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                                    {crumb.href ? (
                                        <Link to={crumb.href} className="hover:text-white transition-colors duration-200">
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span className="text-white/80 font-medium">{crumb.label}</span>
                                    )}
                                </span>
                            ))}
                        </motion.nav>
                    )}

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight drop-shadow-lg"
                    >
                        {t}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-lg md:text-xl text-white/60 mt-5 max-w-3xl leading-relaxed"
                    >
                        {d}
                    </motion.p>
                </div>

                {/* Diagonal bottom edge */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-16 bg-background"
                    style={{ clipPath: "polygon(0 100%, 100% 0, 100% 100%)" }}
                />
            </section>

            {/* Content area */}
            <section className="py-16 lg:py-24">
                <div className="container mx-auto px-4 md:px-6">
                    {children || (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="max-w-4xl"
                        >
                            <div className="rounded-2xl border border-border bg-card p-8 lg:p-12">
                                <p className="text-muted-foreground text-lg">
                                    {language === "ru"
                                        ? "Содержимое этой страницы скоро будет добавлено. Следите за обновлениями."
                                        : language === "kk"
                                            ? "Бұл беттің мазмұны жақында қосылады. Жаңартуларды бақылаңыз."
                                            : "Content for this page is coming soon. Stay tuned for updates."}
                                </p>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>
        </>
    );
};

export default PageSkeleton;
