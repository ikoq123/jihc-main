import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { ServiceData } from "@/lib/googleSheetsCMS";
import { GoogleSheetsStatus } from "@/components/ui/GoogleSheetsStatus";
import * as LucideIcons from "lucide-react";
import {
  Laptop, Code, PenTool, DollarSign, Shield, Scale, Briefcase,
  ChevronRight, Check
} from "lucide-react";

const defaultServices: Partial<ServiceData>[] = [
  { id: "1", title_en: "FinTech Solutions", description_en: "Financial technology and banking innovations", icon: "Laptop", category: "fintech", features: "Digital Banking,Blockchain,Payment Systems" },
  { id: "2", title_en: "Healthcare IT", description_en: "Digital health solutions and medical informatics", icon: "Shield", category: "healthcare", features: "Medical Records,Telemedicine,Health Analytics" },
  { id: "3", title_en: "Web Development", description_en: "Modern web applications and platforms", icon: "Code", category: "fintech", features: "React,TypeScript,Cloud" },
  { id: "4", title_en: "UI/UX Design", description_en: "User experience and interface design", icon: "PenTool", category: "healthcare", features: "Figma,Prototyping,User Research" },
  { id: "5", title_en: "Business Analytics", description_en: "Data-driven business intelligence solutions", icon: "DollarSign", category: "fintech", features: "Data Science,Visualization,Reporting" },
  { id: "6", title_en: "Legal Tech", description_en: "Technology solutions for legal processes", icon: "Scale", category: "healthcare", features: "Document Automation,Compliance,E-Discovery" },
];

const iconMap: Record<string, any> = { Laptop, Code, PenTool, DollarSign, Shield, Scale, Briefcase };

/* Unique accent per category */
const categoryAccent: Record<string, { border: string; iconBg: string; tagBg: string; tagText: string }> = {
  fintech: { border: "border-blue-500/20 hover:border-blue-500/40", iconBg: "bg-blue-500/10 group-hover:bg-blue-500 group-hover:text-white", tagBg: "bg-blue-500/10", tagText: "text-blue-500" },
  healthcare: { border: "border-emerald-500/20 hover:border-emerald-500/40", iconBg: "bg-emerald-500/10 group-hover:bg-emerald-500 group-hover:text-white", tagBg: "bg-emerald-500/10", tagText: "text-emerald-500" },
};

const ServicesSection = () => {
  const { get } = useCopy();
  const { language } = useLanguage();
  const { data: servicesData, loading, error } = useGoogleSheetsData<ServiceData>({ sheetName: "Services" });

  const services = (servicesData.length > 0 ? servicesData : defaultServices as ServiceData[]).slice(0, 6);

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/[0.02] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/[0.02] rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative">
        {/* Section header */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-medium mb-6">
            <Briefcase className="w-4 h-4" />
            {get("services_badge")}
          </motion.div>
          <motion.h2 variants={fadeUpVariants} className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            {get("services_heading")}
          </motion.h2>
          <motion.p variants={fadeUpVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {get("services_subheading")}
          </motion.p>
        </motion.div>

        {/* Service cards with animated borders */}
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
        >
          {services.map((service, i) => {
            const title = pickLocalized(service, "title", language, "");
            const desc = pickLocalized(service, "description", language, "");
            const features = (service.features || "").split(",").filter(Boolean).slice(0, 3);
            const IconComp = iconMap[service.icon] || (LucideIcons as any)[service.icon] || Briefcase;
            const accent = categoryAccent[service.category || "fintech"] || categoryAccent.fintech;

            return (
              <motion.div
                key={service.id || i}
                variants={cardVariants}
                className="group"
              >
                <div className={`relative rounded-2xl border bg-card p-7 h-full flex flex-col transition-all duration-400 hover:shadow-xl ${accent.border}`}>
                  {/* Icon with category-colored background */}
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-all duration-400 ${accent.iconBg}`}>
                    <IconComp className="w-7 h-7" />
                  </div>

                  <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{title}</h3>
                  <p className="text-muted-foreground text-sm mb-5 flex-1">{desc}</p>

                  {/* Feature tags with dot indicators */}
                  {features.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {features.map((feat, fi) => (
                        <span key={fi} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${accent.tagBg} ${accent.tagText}`}>
                          <Check className="w-3 h-3" />
                          {feat.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <GoogleSheetsStatus sheetName="Services" data={servicesData} loading={loading} error={error || null} />
    </section>
  );
};

export default ServicesSection;
