import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    BookOpen,
    Calculator,
    Code,
    Palette,
    AlertCircle,
    Clock,
    Target,
    ClipboardCheck,
    ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const examIcons = [BookOpen, Calculator, Code, Palette];

const AdmissionsExams = () => {
    const { get } = useCopy();

    const exams = [
        {
            icon: BookOpen,
            subject: get("admissions_exams_sub_language") || "Language Proficiency",
            format: get("admissions_exams_format_essay") || "Written Essay + Test",
            duration: "120 min",
            programs: get("admissions_exams_prog_all") || "All Academic Programs",
            colorClass: "bg-blue-500",
            topics: ["Grammar", "Literary Analysis", "Vocabulary"]
        },
        {
            icon: Calculator,
            subject: get("admissions_exams_sub_math") || "Mathematics",
            format: get("admissions_exams_format_test") || "Advanced Problems (30 Qs)",
            duration: "90 min",
            programs: "IS, Accounting, Finance",
            colorClass: "bg-purple-500",
            topics: ["Algebra", "Geometry", "Logic"]
        },
        {
            icon: Code,
            subject: get("admissions_exams_sub_it") || "Computer Science",
            format: get("admissions_exams_format_practical") || "Algorithmic Logic + Practical",
            duration: "90 min",
            programs: "Information Systems",
            colorClass: "bg-emerald-500",
            topics: ["Algorithm Basics", "Logic Gates", "Hardware"]
        },
        {
            icon: Palette,
            subject: get("admissions_exams_sub_design") || "Creative Assessment",
            format: get("admissions_exams_format_portfolio") || "Portfolio + Drawing Test",
            duration: "180 min",
            programs: "Graphic Design",
            colorClass: "bg-orange-500",
            topics: ["Composition", "Color Theory", "Freehand Drawing"]
        },
    ];

    return (
        <PageSkeleton
            title="admissions_exams_title"
            description="admissions_exams_desc"
            breadcrumbs={[
                { label: get("admissions_breadcrumb"), href: "/admissions" },
                { label: get("admissions_exams_breadcrumb") },
            ]}
        >
            <div className="max-w-6xl mx-auto space-y-24">
                {/* Intro Section */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportSettings}
                    variants={fadeUpVariants}
                    className="text-center space-y-4"
                >
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                        {get("admissions_exams_subtitle")}
                    </p>
                </motion.div>

                {/* Exam Cards Grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportSettings}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                    {exams.map((exam, i) => (
                        <motion.div
                            key={i}
                            variants={fadeUpVariants}
                            className="bg-card rounded-3xl p-8 border border-border shadow-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden"
                        >
                            <div className={`absolute top-0 left-0 w-1.5 h-full ${exam.colorClass}`} />

                            <div className="flex justify-between items-start mb-6">
                                <div className={`w-14 h-14 rounded-2xl ${exam.colorClass}/10 flex items-center justify-center`}>
                                    <exam.icon className={`w-7 h-7 ${exam.colorClass.replace('bg-', 'text-')}`} />
                                </div>
                                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground bg-muted px-3 py-1 rounded-full">
                                    <Clock className="w-4 h-4" />
                                    {exam.duration}
                                </div>
                            </div>

                            <h3 className="text-2xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                {exam.subject}
                            </h3>
                            <p className="text-sm text-primary font-semibold mb-6 flex items-center gap-2">
                                <Target className="w-4 h-4" />
                                {exam.programs}
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                    <ClipboardCheck className="w-5 h-5 text-muted-foreground mt-0.5" />
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">Format</p>
                                        <p className="text-sm text-foreground/80">{exam.format}</p>
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-border/50">
                                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Key Topics</p>
                                    <div className="flex flex-wrap gap-2">
                                        {exam.topics.map((tag, j) => (
                                            <span key={j} className="bg-muted text-foreground/70 text-xs px-2.5 py-1 rounded-md">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <Link to="/admissions/requirements">
                                <Button variant="ghost" className="w-full mt-8 group/btn rounded-xl border border-border">
                                    {get("admissions_exams_prepare") || "Study Guide"}
                                    <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Note Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-primary/5 rounded-[2rem] p-8 md:p-12 border border-primary/10 flex flex-col md:flex-row gap-8 items-center"
                >
                    <div className="w-20 h-20 rounded-full bg-white shadow-xl flex items-center justify-center flex-shrink-0 animate-float">
                        <AlertCircle className="w-10 h-10 text-primary" />
                    </div>
                    <div className="text-center md:text-left space-y-2">
                        <h4 className="text-2xl font-display font-bold text-foreground">
                            {get("admissions_exams_note_title")}
                        </h4>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            {get("admissions_exams_note_text")}
                        </p>
                    </div>
                </motion.div>
            </div>
        </PageSkeleton>
    );
};

export default AdmissionsExams;
