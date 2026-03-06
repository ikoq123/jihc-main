import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import {
    HelpCircle,
    MessageCircle,
    Search,
    ChevronDown,
    Plus,
    Minus,
    FileText,
    CreditCard,
    GraduationCap,
    Clock
} from "lucide-react";
import { useState } from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AdmissionsFaq = () => {
    const { get } = useCopy();
    const [searchTerm, setSearchTerm] = useState("");

    const categories = [
        { id: "docs", label: get("admissions_faq_cat_docs") || "Documents", icon: FileText },
        { id: "process", label: get("admissions_faq_cat_process") || "Application", icon: Clock },
        { id: "financial", label: get("admissions_faq_cat_money") || "Tuition & Aid", icon: CreditCard },
        { id: "academic", label: get("admissions_faq_cat_study") || "Academics", icon: GraduationCap },
    ];

    const faqs = [
        { cat: "docs", q: get("admissions_faq_q1") || "What documents are required for initial registration?", a: get("admissions_faq_a1") || "For initial registration, you need your national ID, school certificate (attestat), and 6 photos. Medical forms and UNT results can be submitted later during the enrollment phase." },
        { cat: "process", q: get("admissions_faq_q2") || "When does the 2024 application period end?", a: get("admissions_faq_a2") || "Primary applications are accepted until August 25th. However, we recommend applying before July 15th to ensure priority consideration for scholarships." },
        { cat: "financial", q: get("admissions_faq_q3") || "Do you accept government grants?", a: get("admissions_faq_a3") || "Yes! JIHC accepts all state-funded educational grants. Additionally, we offer internal scholarships for top-performing students and discounts for families with multiple students." },
        { cat: "academic", q: get("admissions_faq_q4") || "Are the programs taught in English?", a: get("admissions_faq_a4") || "Most programs are taught in Kazakh or Russian, but we have English-intensive Information Systems tracks and provide optional English language support classes for all students." },
        { cat: "process", q: get("admissions_faq_q5") || "Is the entrance exam mandatory for all?", a: get("admissions_faq_a5") || "Applicants with high UNT/ENT scores (above 85 points) may be exempt from certain internal exams. Portfolio-based programs like Graphic Design always require an interview." },
        { cat: "docs", q: get("admissions_faq_q6") || "Can I submit scanned copies of documents?", a: get("admissions_faq_a6") || "You can upload scans for the online application, but original physical documents must be brought to the admissions office for final enrollment verification." },
    ];

    const [activeCat, setActiveCat] = useState("all");

    const filteredFaqs = faqs.filter(faq => {
        const matchesSearch = faq.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
            faq.a.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCat = activeCat === "all" || faq.cat === activeCat;
        return matchesSearch && matchesCat;
    });

    return (
        <PageSkeleton
            title="admissions_faq_title"
            description="admissions_faq_desc"
            breadcrumbs={[
                { label: get("admissions_breadcrumb"), href: "/admissions" },
                { label: "FAQ" },
            ]}
        >
            <div className="max-w-4xl mx-auto space-y-16">
                {/* Search & Categories */}
                <div className="space-y-8">
                    <div className="relative">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder={get("admissions_faq_search") || "Search your question..."}
                            className="w-full pl-16 pr-8 py-6 rounded-3xl border-2 border-border bg-card text-lg focus:border-primary transition-all outline-none shadow-sm focus:shadow-xl focus:shadow-primary/5"
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap gap-3 justify-center">
                        <Button
                            variant={activeCat === "all" ? "default" : "outline"}
                            className="rounded-full px-6"
                            onClick={() => setActiveCat("all")}
                        >
                            {get("admissions_faq_cat_all") || "All Questions"}
                        </Button>
                        {categories.map((cat) => (
                            <Button
                                key={cat.id}
                                variant={activeCat === cat.id ? "default" : "outline"}
                                className="rounded-full px-6 gap-2"
                                onClick={() => setActiveCat(cat.id)}
                            >
                                <cat.icon className="w-4 h-4" />
                                {cat.label}
                            </Button>
                        ))}
                    </div>
                </div>

                {/* FAQ Accordion */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportSettings}
                    variants={staggerContainer}
                >
                    {filteredFaqs.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full space-y-4">
                            {filteredFaqs.map((faq, i) => (
                                <motion.div key={i} variants={fadeUpVariants}>
                                    <AccordionItem
                                        value={`item-${i}`}
                                        className="border border-border bg-card rounded-2xl px-6 py-2 transition-all data-[state=open]:border-primary/50 data-[state=open]:shadow-lg data-[state=open]:shadow-primary/5"
                                    >
                                        <AccordionTrigger className="text-lg font-bold text-foreground hover:text-primary transition-colors text-left hover:no-underline gap-4">
                                            <span className="flex-1">{faq.q}</span>
                                        </AccordionTrigger>
                                        <AccordionContent className="text-muted-foreground text-[1.1rem] leading-relaxed pt-2 pb-6">
                                            {faq.a}
                                        </AccordionContent>
                                    </AccordionItem>
                                </motion.div>
                            ))}
                        </Accordion>
                    ) : (
                        <div className="text-center py-20 bg-muted/30 rounded-3xl border border-dashed border-border">
                            <HelpCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                            <p className="text-muted-foreground">No questions found matching your search.</p>
                        </div>
                    )}
                </motion.div>

                {/* Contact CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-primary rounded-[2.5rem] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
                    <div className="flex-1 space-y-4 text-center md:text-left">
                        <h3 className="text-3xl font-display font-bold">Still have questions?</h3>
                        <p className="text-white/80 text-lg">
                            Our admissions experts are here to help you every step of the way.
                        </p>
                    </div>
                    <Link to="/college/contacts">
                        <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold rounded-2xl px-8 py-7 text-lg shadow-xl shadow-black/10">
                            <MessageCircle className="mr-2 w-6 h-6" />
                            Contact Support
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </PageSkeleton>
    );
};

export default AdmissionsFaq;
