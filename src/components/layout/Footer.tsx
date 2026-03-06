import { Link } from "react-router-dom";
import { Mail, MapPin, Phone, GraduationCap, ExternalLink } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { pickLocalized } from "@/lib/i18n";
import logo from "@/assets/logo.png";

const Footer = () => {
  const { language } = useLanguage();
  const currentYear = new Date().getFullYear();

  const t = (obj: { en: string; ru: string; kk: string }) =>
    pickLocalized(obj, "" as never, language, obj.en) || obj[language] || obj.en;

  const brandName = t({ en: "JIHC College", ru: "Колледж JIHC", kk: "JIHC Колледжі" });
  const tagline = t({
    en: "Building futures through quality education in IT, Business, Design, and Law.",
    ru: "Строим будущее через качественное образование в IT, бизнесе, дизайне и праве.",
    kk: "IT, бизнес, дизайн және құқық саласындағы сапалы білім арқылы болашақ қалыптастыру.",
  });

  const collegeLinks = [
    { label: t({ en: "About Us", ru: "О нас", kk: "Біз туралы" }), href: "/college/about" },
    { label: t({ en: "Specialties", ru: "Специальности", kk: "Мамандықтар" }), href: "/specialties" },
    { label: t({ en: "Infrastructure", ru: "Инфраструктура", kk: "Инфрақұрылым" }), href: "/infrastructure" },
    { label: t({ en: "News", ru: "Новости", kk: "Жаңалықтар" }), href: "/news" },
  ];

  const admissionLinks = [
    { label: t({ en: "Apply Now", ru: "Подать заявку", kk: "Өтініш беру" }), href: "/admissions" },
    { label: t({ en: "Tuition & Fees", ru: "Обучение", kk: "Оқу ақысы" }), href: "/admissions/fees" },
    { label: t({ en: "Calendar", ru: "Календарь", kk: "Күнтізбе" }), href: "/calendar" },
    { label: t({ en: "Contact", ru: "Контакты", kk: "Байланыс" }), href: "/college/contacts" },
  ];

  const socialLinks = [
    { label: "Instagram", href: "https://instagram.com/jihc.kz" },
    { label: "YouTube", href: "https://youtube.com/@jihc" },
    { label: "Telegram", href: "https://t.me/jihc_college" },
  ];

  return (
    <footer className="relative bg-[hsl(222,47%,5%)] text-white/70 overflow-hidden">
      {/* Animated gradient top line */}
      <div className="gradient-line-top" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-[0.04] pointer-events-none" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/3 w-[500px] h-[300px] bg-blue-500/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Main Footer Content */}
        <div className="pt-16 pb-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <img src={logo} alt="JIHC" className="h-11 w-auto group-hover:scale-105 transition-transform" />
              <div>
                <div className="text-lg font-display font-bold text-white group-hover:text-primary transition-colors">{brandName}</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-6 text-white/50">{tagline}</p>

            {/* Contact info compact */}
            <div className="space-y-3 text-sm">
              <a href="mailto:info@jihc.kz" className="flex items-center gap-2.5 text-white/50 hover:text-blue-400 transition-colors">
                <Mail className="w-4 h-4 text-blue-400/60 flex-shrink-0" /> info@jihc.kz
              </a>
              <a href="tel:+77001234567" className="flex items-center gap-2.5 text-white/50 hover:text-blue-400 transition-colors">
                <Phone className="w-4 h-4 text-blue-400/60 flex-shrink-0" /> +7 (700) 123-45-67
              </a>
              <div className="flex items-start gap-2.5 text-white/50">
                <MapPin className="w-4 h-4 text-blue-400/60 flex-shrink-0 mt-0.5" />
                <span>{t({ en: "Almaty, Kazakhstan", ru: "Алматы, Казахстан", kk: "Алматы, Қазақстан" })}</span>
              </div>
            </div>
          </div>

          {/* College Links */}
          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-5 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary/60" />
              {t({ en: "College", ru: "Колледж", kk: "Колледж" })}
            </h3>
            <ul className="space-y-3">
              {collegeLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/50 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions Links */}
          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-5">
              {t({ en: "Admissions", ru: "Поступление", kk: "Түсу" })}
            </h3>
            <ul className="space-y-3">
              {admissionLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/50 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Connect */}
          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider mb-5">
              {t({ en: "Connect", ru: "Связаться", kk: "Байланыс" })}
            </h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/50 hover:text-blue-400 transition-colors inline-flex items-center gap-1.5 group"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.08] py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {currentYear} {brandName}. {t({ en: "All rights reserved.", ru: "Все права защищены.", kk: "Барлық құқықтар қорғалған." })}</p>
          <div className="flex items-center gap-5">
            <Link to="/college/about" className="hover:text-white/70 transition-colors">
              {t({ en: "Privacy Policy", ru: "Конфиденциальность", kk: "Құпиялылық" })}
            </Link>
            <Link to="/college/about" className="hover:text-white/70 transition-colors">
              {t({ en: "Terms of Use", ru: "Условия", kk: "Шарттар" })}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
