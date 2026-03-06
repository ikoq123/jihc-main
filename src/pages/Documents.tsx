import { useState } from "react";
import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, cardVariants, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { FileText, Download, FileSpreadsheet, FileCheck, FolderOpen } from "lucide-react";

/* ── document data ── */
const documents = [
    { nameKey: "Student Handbook 2023–2024", category: "general", size: "2.4 MB", type: "PDF" },
    { nameKey: "Academic Calendar 2023–2024", category: "academic", size: "1.1 MB", type: "PDF" },
    { nameKey: "Admission Application Form", category: "admissions", size: "450 KB", type: "DOCX" },
    { nameKey: "Tuition Fee Schedule", category: "financial", size: "320 KB", type: "PDF" },
    { nameKey: "Scholarship Application Form", category: "financial", size: "280 KB", type: "DOCX" },
    { nameKey: "Internal Code of Conduct", category: "general", size: "1.8 MB", type: "PDF" },
    { nameKey: "Curriculum — Information Systems", category: "academic", size: "560 KB", type: "PDF" },
    { nameKey: "Internship Agreement Template", category: "academic", size: "210 KB", type: "DOCX" },
];

const categories = ["all", "general", "academic", "admissions", "financial"] as const;

const categoryColors: Record<string, string> = {
    general: "bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20",
    academic: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20",
    admissions: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
    financial: "bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20",
};

const typeIcons: Record<string, typeof FileText> = {
    PDF: FileCheck,
    DOCX: FileSpreadsheet,
};

const Documents = () => {
    const { get } = useCopy();
    const [filter, setFilter] = useState("all");
    const filtered = filter === "all" ? documents : documents.filter(d => d.category === filter);

    const categoryLabel = (cat: string) => {
        if (cat === "all") return get("documents_all");
        return get(`documents_${cat}`);
    };

    return (
        <PageSkeleton
            title="documents_title"
            description="documents_desc"
            breadcrumbs={[{ label: get("documents_breadcrumb") }]}
        >
            {/* Filter Toolbar */}
            <section className="py-6 bg-muted/30 border-b border-border/50 sticky top-16 z-20 backdrop-blur-md">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <div className="flex flex-wrap items-center gap-2">
                        <FolderOpen className="w-4 h-4 text-primary mr-1" />
                        {categories.map(cat => (
                            <button key={cat} onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${filter === cat
                                    ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                                    : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                                    }`}>
                                {categoryLabel(cat)}
                                {cat !== "all" && (
                                    <span className="ml-1.5 text-xs opacity-60">
                                        ({documents.filter(d => d.category === cat).length})
                                    </span>
                                )}
                            </button>
                        ))}
                        <span className="ml-auto text-sm text-muted-foreground hidden sm:block">
                            {filtered.length} {get("documents_count")}
                        </span>
                    </div>
                </div>
            </section>

            {/* Documents Table */}
            <section className="py-12 md:py-20 bg-background">
                <div className="container mx-auto px-4 md:px-6 max-w-5xl">
                    <motion.div initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}>
                        {/* Table header — desktop */}
                        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider border-b border-border/50 mb-2">
                            <div className="col-span-6">Name</div>
                            <div className="col-span-2 text-center">Category</div>
                            <div className="col-span-1 text-center">Type</div>
                            <div className="col-span-1 text-center">Size</div>
                            <div className="col-span-2 text-right">Action</div>
                        </div>

                        {filtered.map((doc, i) => {
                            const TypeIcon = typeIcons[doc.type] || FileText;
                            const colorClass = categoryColors[doc.category] || categoryColors.general;
                            return (
                                <motion.div key={i} variants={cardVariants}
                                    className="group grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center p-5 md:px-6 md:py-4 rounded-2xl md:rounded-xl transition-all duration-200 hover:bg-muted/50 border border-transparent hover:border-border/50 mb-1"
                                >
                                    {/* Name + icon */}
                                    <div className="md:col-span-6 flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                                            <TypeIcon className="w-5 h-5 text-primary" />
                                        </div>
                                        <span className="font-medium text-foreground group-hover:text-primary transition-colors">{doc.nameKey}</span>
                                    </div>
                                    {/* Category pill */}
                                    <div className="md:col-span-2 flex md:justify-center">
                                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${colorClass}`}>
                                            {categoryLabel(doc.category)}
                                        </span>
                                    </div>
                                    {/* Type badge */}
                                    <div className="md:col-span-1 flex md:justify-center">
                                        <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-muted-foreground">{doc.type}</span>
                                    </div>
                                    {/* Size */}
                                    <div className="md:col-span-1 text-sm text-muted-foreground md:text-center">{doc.size}</div>
                                    {/* Download */}
                                    <div className="md:col-span-2 flex md:justify-end">
                                        <button className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 text-primary font-medium text-sm hover:bg-primary hover:text-white transition-all duration-200">
                                            <Download className="w-4 h-4" />
                                            {get("documents_download")}
                                        </button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </div>
            </section>
        </PageSkeleton>
    );
};

export default Documents;
