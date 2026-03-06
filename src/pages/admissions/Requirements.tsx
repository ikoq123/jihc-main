import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    FileText,
    Stethoscope,
    FolderPlus,
    AlertTriangle,
    CheckCircle2,
    Info
} from "lucide-react";

const RequirementSection = ({ icon: Icon, title, items, colorClass }: { icon: any, title: string, items: string[], colorClass: string }) => (
    <motion.div variants={fadeUpVariants} className="group h-full">
        <div className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-xl transition-all duration-300 h-full relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 ${colorClass.replace('text-', 'bg-')}/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-500`} />

            <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-2xl ${colorClass.replace('text-', 'bg-')}/10 flex items-center justify-center ${colorClass}`}>
                    <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-bold text-foreground">{title}</h3>
            </div>

            <ul className="space-y-4">
                {items.map((item, i) => (
                    <li key={i} className="flex items-start gap-4">
                        <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full ${colorClass.replace('text-', 'bg-')}/10 flex items-center justify-center`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 ${colorClass}`} />
                        </div>
                        <span className="text-foreground/80 leading-relaxed">{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    </motion.div>
);

const AdmissionsRequirements = () => {
    const { get } = useCopy();

    const sections = [
        {
            icon: FileText,
            title: get("admissions_req_mandatory"),
            colorClass: "text-primary",
            items: [
                get("admissions_req_mandatory_1") || "Original school certificate (attestat) with transcript",
                get("admissions_req_mandatory_2") || "Copy of National ID (plus original for verification)",
                get("admissions_req_mandatory_3") || "6 digital photos (3×4 cm)",
                get("admissions_req_mandatory_4") || "UNT/ENT score certificate (if applicable)"
            ]
        },
        {
            icon: Stethoscope,
            title: get("admissions_req_medical"),
            colorClass: "text-emerald-500",
            items: [
                get("admissions_req_medical_1") || "Medical certificate form 086-U",
                get("admissions_req_medical_2") || "Current fluorography results",
                get("admissions_req_medical_3") || "Copy of vaccination health card",
                get("admissions_req_medical_4") || "Specialty medical clearance (if required)"
            ]
        },
        {
            icon: FolderPlus,
            title: get("admissions_req_additional"),
            colorClass: "text-purple-500",
            items: [
                get("admissions_req_additional_1") || "Orphan status or disability documentation",
                get("admissions_req_additional_2") || "Certificates of Olympiads or sports achievements",
                get("admissions_req_additional_3") || "International English proficiency proof (optional)",
                get("admissions_req_additional_4") || "Letters of recommendation (optional)"
            ]
        },
    ];

    return (
        <PageSkeleton
            title="admissions_req_title"
            description="admissions_req_desc"
            breadcrumbs={[
                { label: get("admissions_breadcrumb"), href: "/admissions" },
                { label: get("admissions_req_breadcrumb") },
            ]}
        >
            <div className="space-y-16">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportSettings}
                    variants={staggerContainer}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-8"
                >
                    {sections.map((sec, i) => (
                        <RequirementSection key={i} {...sec} />
                    ))}
                </motion.div>

                {/* Important Notes */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="bg-accent/30 rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden border border-border/50"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
                    <div className="flex flex-col md:flex-row gap-8 items-start relative z-10">
                        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                            <AlertTriangle className="w-8 h-8 text-amber-500" />
                        </div>
                        <div className="space-y-4">
                            <h3 className="text-2xl font-display font-bold text-foreground">
                                {get("admissions_req_important")}
                            </h3>
                            <div className="grid md:grid-cols-2 gap-6 text-muted-foreground leading-relaxed">
                                <p>
                                    {get("admissions_req_note_1") || "All documents issued in a foreign language must be translated into Kazakh or Russian and notarized."}
                                </p>
                                <p>
                                    {get("admissions_req_note_2") || "Documents from foreign educational institutions may require an apostille or legalization depending on international treaties."}
                                </p>
                            </div>
                            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary pt-2">
                                <Info className="w-4 h-4" />
                                {get("admissions_req_deadline_note") || "Submission deadline for 2024: August 25th"}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </PageSkeleton>
    );
};

export default AdmissionsRequirements;
