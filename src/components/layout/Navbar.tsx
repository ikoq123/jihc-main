import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Menu, X, ChevronDown, Phone, Mail } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { useLanguage } from "@/hooks/useLanguage";
import { navigationConfig, type NavItem } from "@/config/nav";
import type { Language } from "@/lib/i18n";

/** Get localized label from nav item */
const getLabel = (item: NavItem, lang: Language) => item.label[lang] || item.label.en;

/** Desktop dropdown for a single nav item */
const NavDropdown = ({
  item,
  lang,
  isActive,
  showDarkNav,
}: {
  item: NavItem;
  lang: Language;
  isActive: boolean;
  showDarkNav: boolean;
}) => {
  const [open, setOpen] = useState(false);
  let timeout: ReturnType<typeof setTimeout>;

  const handleEnter = () => {
    clearTimeout(timeout);
    setOpen(true);
  };

  const handleLeave = () => {
    timeout = setTimeout(() => setOpen(false), 150);
  };

  if (!item.children || item.children.length === 0) {
    return (
      <Link
        to={item.href}
        className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
          ? "text-primary bg-primary/10"
          : showDarkNav
            ? "text-muted-foreground hover:text-foreground hover:bg-muted"
            : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
      >
        {getLabel(item, lang)}
      </Link>
    );
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <Link
        to={item.href}
        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${isActive
          ? "text-primary bg-primary/10"
          : showDarkNav
            ? "text-muted-foreground hover:text-foreground hover:bg-muted"
            : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
      >
        {getLabel(item, lang)}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""
            }`}
        />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute top-full left-0 pt-2 z-50"
          >
            <div className="min-w-[220px] rounded-xl border border-border bg-popover/95 backdrop-blur-xl shadow-xl shadow-black/10 p-2">
              {item.children.map((child) => (
                <Link
                  key={child.id}
                  to={child.href}
                  className="block px-3 py-2.5 text-sm rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {getLabel(child, lang)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/** Mobile accordion nav item */
const MobileNavItem = ({
  item,
  lang,
  isActive,
  showDarkNav,
  onNavigate,
}: {
  item: NavItem;
  lang: Language;
  isActive: boolean;
  showDarkNav: boolean;
  onNavigate: () => void;
}) => {
  const [expanded, setExpanded] = useState(false);

  if (!item.children || item.children.length === 0) {
    return (
      <Link
        to={item.href}
        onClick={onNavigate}
        className={`block py-3 px-4 rounded-lg text-base font-medium transition-colors ${isActive
          ? "text-primary bg-primary/10"
          : showDarkNav
            ? "text-muted-foreground hover:text-foreground hover:bg-muted"
            : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
      >
        {getLabel(item, lang)}
      </Link>
    );
  }

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className={`flex items-center justify-between w-full py-3 px-4 rounded-lg text-base font-medium transition-colors ${isActive
          ? "text-primary bg-primary/10"
          : showDarkNav
            ? "text-muted-foreground hover:text-foreground hover:bg-muted"
            : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
      >
        {getLabel(item, lang)}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${expanded ? "rotate-180" : ""
            }`}
        />
      </button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-4 pb-2 space-y-1">
              {item.children.map((child) => (
                <Link
                  key={child.id}
                  to={child.href}
                  onClick={onNavigate}
                  className="block py-2 px-4 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  {getLabel(child, lang)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = () => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const showDarkNav = !isHomePage || scrolled;

  const isActiveRoute = useCallback(
    (item: NavItem): boolean => {
      if (location.pathname === item.href) return true;
      if (item.children) {
        return item.children.some((c) => location.pathname === c.href);
      }
      // Check prefix match for parent routes (e.g. /college matches /college/about)
      if (item.href !== "/" && location.pathname.startsWith(item.href)) return true;
      return false;
    },
    [location.pathname]
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${showDarkNav
        ? "bg-background/80 backdrop-blur-2xl border-b border-border shadow-lg shadow-primary/5"
        : "bg-transparent border-b border-transparent"
        }`}
    >
      {/* Top utility bar (visible on scroll or non-home) */}
      <div
        className={`hidden lg:block transition-all duration-300 border-b ${showDarkNav ? "border-border/50" : "border-white/10"
          }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-10 text-xs">
            <div className={`flex items-center gap-4 ${showDarkNav ? "text-muted-foreground" : "text-white/60"}`}>
              <a href="tel:+77001234567" className="flex items-center gap-1 hover:text-primary transition-colors">
                <Phone className="w-3 h-3" />
                +7 (700) 123-45-67
              </a>
              <a href="mailto:info@jihc.edu.kz" className="flex items-center gap-1 hover:text-primary transition-colors">
                <Mail className="w-3 h-3" />
                info@jihc.edu.kz
              </a>
            </div>
            <div className="flex items-center gap-3">
              <LanguageSwitcher scrolled={showDarkNav} />

            </div>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16 lg:h-14">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/30 overflow-hidden">
                <Logo className="h-7 w-7" />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-lg font-display font-bold leading-tight transition-colors duration-300 ${showDarkNav ? "text-foreground" : "text-white"
                    }`}
                >
                  JIHC
                </span>
                <span
                  className={`text-[10px] font-medium leading-tight transition-colors duration-300 ${showDarkNav ? "text-muted-foreground" : "text-white/60"
                    }`}
                >
                  {language === "ru"
                    ? "Колледж"
                    : language === "kk"
                      ? "Колледж"
                      : "College"}
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navigationConfig.map((item) => (
              <NavDropdown
                key={item.id}
                item={item}
                lang={language}
                isActive={isActiveRoute(item)}
                showDarkNav={showDarkNav}
              />
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/admissions">
              <Button
                variant={showDarkNav ? "default" : "secondary"}
                size="sm"
                className="shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all font-semibold"
              >
                {language === "ru"
                  ? "Поступить"
                  : language === "kk"
                    ? "Түсу"
                    : "Apply Now"}
              </Button>
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">

            <LanguageSwitcher scrolled={showDarkNav} />
            <motion.button
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-lg transition-colors ${showDarkNav
                ? "text-foreground hover:bg-muted"
                : "text-white hover:bg-white/10"
                }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <div
                className={`py-4 border-t max-h-[70vh] overflow-y-auto ${showDarkNav ? "border-border" : "border-white/10"
                  }`}
              >
                <div className="flex flex-col gap-0.5">
                  {navigationConfig.map((item) => (
                    <MobileNavItem
                      key={item.id}
                      item={item}
                      lang={language}
                      isActive={isActiveRoute(item)}
                      showDarkNav={showDarkNav}
                      onNavigate={() => setIsOpen(false)}
                    />
                  ))}
                  <div className="pt-3 px-4">
                    <Link to="/admissions" onClick={() => setIsOpen(false)}>
                      <Button variant="default" size="sm" className="w-full">
                        {language === "ru"
                          ? "Поступить"
                          : language === "kk"
                            ? "Түсу"
                            : "Apply Now"}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
