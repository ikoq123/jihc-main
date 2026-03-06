import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useCopy } from "@/hooks/useCopy";
import { SeoHead } from "@/components/seo/SeoHead";
import { motion } from "framer-motion";
import { Home, Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  const { get } = useCopy();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SeoHead title={`404 — ${get("notfound_title")}`} description={get("notfound_message")} />
      <main className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
        {/* decorative background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-destructive/5 rounded-full blur-3xl" />
          <div className="absolute inset-0 grid-pattern opacity-50" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-lg">
          {/* animated 404 number */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="mb-6"
          >
            <span className="text-[8rem] md:text-[10rem] font-display font-bold leading-none text-gradient select-none">
              404
            </span>
          </motion.div>

          {/* pulsing glow ring */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
              {get("notfound_title")}
            </h1>
            <p className="text-muted-foreground text-lg mb-10 max-w-md mx-auto">
              {get("notfound_message")}
            </p>
          </motion.div>

          {/* action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <Link to="/">
              <Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
                <Home className="w-4 h-4" />
                {get("notfound_home")}
              </Button>
            </Link>
            <Link to="/search">
              <Button variant="outline" size="lg" className="gap-2">
                <Search className="w-4 h-4" />
                {get("notfound_search")}
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
