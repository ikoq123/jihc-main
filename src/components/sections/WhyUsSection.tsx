import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { WhyUsData } from "@/lib/googleSheetsCMS";
import { GoogleSheetsStatus } from "@/components/ui/GoogleSheetsStatus";
import * as LucideIcons from "lucide-react";
import { Star, Trophy, Users, Target, Zap, Heart } from "lucide-react";

const gradientColors = [
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-violet-500 to-purple-600",
  "from-rose-500 to-pink-600",
  "from-cyan-500 to-blue-600",
];

const defaultIconMap: Record<string, any> = { Star, Trophy, Users, Target, Zap, Heart };
const defaultIcons = [Star, Trophy, Users, Target, Zap, Heart];

const defaultReasons: Partial<WhyUsData>[] = [
  { id: "1", title_en: "Expert Faculty", description_en: "Learn from industry professionals with real-world experience.", icon: "Trophy", order: "1" },
  { id: "2", title_en: "Modern Campus", description_en: "State-of-the-art facilities and learning environments.", icon: "Star", order: "2" },
  { id: "3", title_en: "Career Support", description_en: "Dedicated career services and employer partnerships.", icon: "Target", order: "3" },
  { id: "4", title_en: "Global Network", description_en: "Access to international exchange programs and partnerships.", icon: "Users", order: "4" },
];

const WhyUsSection = () => {
  const { get } = useCopy();
  const { language } = useLanguage();
  const { data: whyUsData, loading, error } = useGoogleSheetsData<WhyUsData>({ sheetName: "WhyUs" });

  const reasons = ((whyUsData.length > 0 ? whyUsData : defaultReasons) as WhyUsData[])
    .sort((a, b) => parseInt(String(a.order || "0")) - parseInt(String(b.order || "0")));

  return (
    <section className="py-24 md:py-32 bg-muted/30 relative overflow-hidden">
      {/* Floating ornamental shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-[15%] w-20 h-20 border border-primary/10 rounded-2xl rotate-12"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-32 left-[10%] w-16 h-16 border border-emerald-500/10 rounded-full"
        />
        <motion.div
          animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 right-[8%] w-10 h-10 border border-amber-500/10 rounded-lg rotate-45"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-medium mb-6">
            <Heart className="w-4 h-4" />
            {get("whyus_badge")}
          </motion.div>
          <motion.h2 variants={fadeUpVariants} className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            {get("whyus_heading")}
          </motion.h2>
          <motion.p variants={fadeUpVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {get("whyus_subheading")}
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto"
        >
          {reasons.map((reason, i) => {
            const title = pickLocalized(reason, "title", language, "");
            const desc = pickLocalized(reason, "description", language, "");
            const IconComp = defaultIconMap[reason.icon] || (LucideIcons as any)[reason.icon] || defaultIcons[i % defaultIcons.length];
            const gradient = gradientColors[i % gradientColors.length];

            return (
              <motion.div key={reason.id || i} variants={cardVariants} className="group">
                <div className="relative rounded-2xl border border-border/50 bg-card p-7 text-center h-full hover:shadow-xl hover:border-primary/20 transition-all duration-400 hover:-translate-y-2">
                  {/* Gradient number badge */}
                  <div className={`absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg text-white font-display font-bold text-lg`}>
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/10 transition-colors">
                    <IconComp className="w-8 h-8 text-primary" />
                  </div>

                  <h3 className="text-lg font-display font-bold text-foreground mb-3 group-hover:text-primary transition-colors">{title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <GoogleSheetsStatus sheetName="WhyUs" data={whyUsData} loading={loading} error={error || null} />
    </section>
  );
};

export default WhyUsSection;
