import { useCopy } from "@/hooks/useCopy";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { BarChart3, TrendingUp } from "lucide-react";
import {
    AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
    BarChart, Bar, CartesianGrid
} from "recharts";

const growthData = [
    { year: "2019", value: 45 },
    { year: "2020", value: 65 },
    { year: "2021", value: 85 },
    { year: "2022", value: 110 },
    { year: "2023", value: 145 },
    { year: "2024", value: 180 },
];

const audienceData = [
    { name: "IT", value: 85 },
    { name: "Business", value: 65 },
    { name: "Design", value: 55 },
    { name: "Law", value: 45 },
    { name: "Health", value: 40 },
];

const ImpactDashboard = () => {
    const { get } = useCopy();

    return (
        <section className="py-24 md:py-32 bg-aurora text-white relative overflow-hidden">
            {/* Glow effect behind charts */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] -translate-y-1/2 bg-blue-500/[0.08] rounded-full blur-[150px]" />
                <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] -translate-y-1/2 bg-indigo-500/[0.06] rounded-full blur-[120px]" />
            </div>

            {/* Grid pattern overlay */}
            <div className="absolute inset-0 grid-pattern opacity-10" />

            <div className="container mx-auto px-4 md:px-6 relative">
                {/* Header */}
                <motion.div
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                    className="text-center mb-16"
                >
                    <motion.div variants={fadeUpVariants} className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/[0.08] border border-white/[0.1] text-white/80 text-sm font-medium mb-6 backdrop-blur-sm">
                        <TrendingUp className="w-4 h-4 text-blue-400" />
                        {get("impact_badge") || "Impact & Growth"}
                    </motion.div>
                    <motion.h2 variants={fadeUpVariants} className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                        {get("impact_heading") || "Our Impact in Numbers"}
                    </motion.h2>
                    <motion.p variants={fadeUpVariants} className="text-lg text-white/50 max-w-2xl mx-auto">
                        {get("impact_subheading") || "Track our growth and success across different programs"}
                    </motion.p>
                </motion.div>

                <motion.div
                    initial="hidden" whileInView="visible" viewport={viewportSettings} variants={staggerContainer}
                    className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
                >
                    {/* Growth Chart */}
                    <motion.div variants={fadeUpVariants}>
                        <Card className="bg-white/[0.05] border-white/[0.08] backdrop-blur-xl hover:bg-white/[0.08] transition-all duration-400 shadow-lg shadow-black/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-3 text-white">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                                        <TrendingUp className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <span className="text-lg font-display">{get("impact_growth_title") || "Student Growth"}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <AreaChart data={growthData}>
                                        <defs>
                                            <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.4} />
                                                <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <XAxis dataKey="year" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ background: "hsl(222, 47%, 11%)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white" }}
                                        />
                                        <Area type="monotone" dataKey="value" stroke="hsl(217, 91%, 60%)" strokeWidth={2.5} fill="url(#growthGrad)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Audience Chart */}
                    <motion.div variants={fadeUpVariants}>
                        <Card className="bg-white/[0.05] border-white/[0.08] backdrop-blur-xl hover:bg-white/[0.08] transition-all duration-400 shadow-lg shadow-black/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="flex items-center gap-3 text-white">
                                    <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                                        <BarChart3 className="w-5 h-5 text-indigo-400" />
                                    </div>
                                    <span className="text-lg font-display">{get("impact_audience_title") || "Program Popularity"}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ResponsiveContainer width="100%" height={250}>
                                    <BarChart data={audienceData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                                        <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                                        <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} tickLine={false} axisLine={false} />
                                        <Tooltip
                                            contentStyle={{ background: "hsl(222, 47%, 11%)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white" }}
                                        />
                                        <Bar dataKey="value" radius={[8, 8, 0, 0]} fill="hsl(225, 73%, 57%)" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ImpactDashboard;
