import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Building,
    MessageCircle,
    ArrowRight,
    Search,
    ChevronRight,
    Headphones,
    Send
} from "lucide-react";

const CollegeContacts = () => {
    const { get } = useCopy();
    const { language } = useLanguage();

    const departments = [
        { name: "Admissions Office", phone: "+7 (727) 000-00-01", email: "admissions@jihc.kz", hours: "9:00–17:00", icon: Building },
        { name: "Academic Office", phone: "+7 (727) 000-00-02", email: "academic@jihc.kz", hours: "9:00–17:00", icon: Building },
        { name: "Student Affairs", phone: "+7 (727) 000-00-03", email: "students@jihc.kz", hours: "9:00–16:00", icon: Building },
        { name: "Finance Department", phone: "+7 (727) 000-00-04", email: "finance@jihc.kz", hours: "9:00–16:00", icon: Building },
    ];

    return (
        <PageSkeleton
            title="college_contacts_title"
            description="college_contacts_desc"
            breadcrumbs={[
                { label: get("college_breadcrumb"), href: "/college/about" },
                { label: get("college_contacts_breadcrumb") },
            ]}
        >
            <div className="space-y-32 -mt-8">
                {/* Main Contact Grid */}
                <section className="grid lg:grid-cols-3 gap-8">
                    {[
                        { title: get("college_contacts_address_label"), val: get("college_contacts_address"), icon: MapPin, color: "blue" },
                        { title: get("college_contacts_phone_label"), val: get("college_contacts_phone"), icon: Phone, color: "emerald" },
                        { title: get("college_contacts_email_label"), val: get("college_contacts_email"), icon: Mail, color: "amber" }
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            className="bg-white dark:bg-slate-900 p-10 rounded-[3rem] border border-slate-100 dark:border-white/5 shadow-xl text-center flex flex-col items-center group"
                        >
                            <div className={`w-16 h-16 rounded-2xl bg-${item.color}-500/10 text-${item.color}-500 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-white transition-all`}>
                                <item.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground mb-4">{item.title}</h3>
                            <p className="text-xl font-bold leading-relaxed">{item.val}</p>
                        </motion.div>
                    ))}
                </section>

                {/* Split Section: Form & Map Info */}
                <section className="grid lg:grid-cols-12 gap-12">
                    {/* Map / Visit Info */}
                    <div className="lg:col-span-12 xl:col-span-5 space-y-8">
                        <div className="p-12 rounded-[4rem] bg-slate-900 text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -mr-32 -mt-32" />
                            <div className="relative z-10 space-y-8">
                                <h2 className="text-4xl font-black">{language === 'ru' ? 'Посети наш кампус' : 'Visit Our Campus'}</h2>
                                <p className="text-slate-400 text-lg font-light leading-relaxed">
                                    {language === 'ru'
                                        ? 'Мы всегда рады гостям. Запишитесь на экскурсию и почувствуйте атмосферу JIHC.'
                                        : 'Experience the energy of our campus first-hand. Our admissions ambassadors are available for personal tours every weekday.'}
                                </p>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                            <Clock className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-slate-500">Working Hours</p>
                                            <p className="font-bold">Monday - Friday, 9AM — 6PM</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                                            <Building className="w-6 h-6 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-slate-500">Entrance</p>
                                            <p className="font-bold">Main Gate A, Reception Desk</p>
                                        </div>
                                    </div>
                                </div>
                                <a href="https://maps.google.com/?q=JIHC+College+Almaty+Kazakhstan" target="_blank" rel="noopener noreferrer" className="w-full py-4 rounded-2xl bg-white text-slate-900 font-black text-lg hover:scale-105 transition-transform flex items-center justify-center gap-3">
                                    Get Directions <ChevronRight className="w-5 h-5" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Department Directory */}
                    <div className="lg:col-span-12 xl:col-span-7 space-y-8">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-black">Direct Contacts</h2>
                            <div className="flex items-center gap-2 text-primary font-bold">
                                <Headphones className="w-5 h-5" /> Support 24/7
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            {departments.map((dept, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ x: 10 }}
                                    className="p-8 rounded-[2.5rem] bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 group hover:border-primary/30 transition-all shadow-lg"
                                >
                                    <h3 className="text-xl font-bold mb-6 group-hover:text-primary transition-colors">{dept.name}</h3>
                                    <div className="space-y-4">
                                        <a href={`tel:${dept.phone}`} className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                                            <Phone className="w-4 h-4 text-primary" />
                                            <span className="font-medium">{dept.phone}</span>
                                        </a>
                                        <a href={`mailto:${dept.email}`} className="flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors">
                                            <Mail className="w-4 h-4 text-primary" />
                                            <span className="font-medium">{dept.email}</span>
                                        </a>
                                    </div>
                                    <div className="mt-8 pt-6 border-t border-slate-50 dark:border-white/5 flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-400">
                                        <span>Available: {dept.hours}</span>
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA: Send Message */}
                <section className="pb-32">
                    <div className="p-12 md:p-24 rounded-[4rem] bg-gradient-to-tr from-slate-50 to-white dark:from-white/5 dark:to-white/10 border border-slate-100 dark:border-white/5 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -mr-48 -mt-48" />
                        <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
                            <div className="max-w-xl space-y-6">
                                <h2 className="text-4xl md:text-5xl font-black">Still have questions?</h2>
                                <p className="text-muted-foreground text-lg leading-relaxed">
                                    Our team usually responds within 24 hours to all inquiries sent via our web portal.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <a href="mailto:info@jihc.kz" className="h-16 px-10 rounded-2xl bg-primary text-white font-black text-lg hover:scale-110 transition-transform shadow-2xl shadow-primary/20 flex items-center gap-3">
                                    <MessageCircle className="w-6 h-6" />
                                    Send Message
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </PageSkeleton>
    );
};

export default CollegeContacts;
