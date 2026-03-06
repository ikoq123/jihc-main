import PageSkeleton from "@/components/ui/PageSkeleton";
import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainer, viewportSettings } from "@/lib/animations";
import { useCopy } from "@/hooks/useCopy";
import { useLanguage } from "@/hooks/useLanguage";
import { useGoogleSheetsData } from "@/hooks/useGoogleSheetsData";
import { pickLocalized } from "@/lib/i18n";
import type { EventData } from "@/lib/googleSheetsCMS";
import {
    Calendar as CalendarIcon,
    ChevronLeft,
    ChevronRight,
    Search,
    LayoutGrid,
    List,
    Plus,
    Share2,
    Rss,
    Filter,
    Clock,
    MapPin,
    ArrowRight,
    ArrowLeft,
    School,
    GraduationCap,
    Trophy,
    Music,
    Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ShimmerCard } from "@/components/ui/ShimmerCard";
import { Link } from "react-router-dom";

const categoryColors: Record<string, string> = {
    "Academic": "bg-primary border-primary",
    "Holiday": "bg-amber-500 border-amber-500",
    "Campus": "bg-slate-400 border-slate-400",
    "Sports": "bg-emerald-500 border-emerald-500",
    "Arts": "bg-purple-500 border-purple-500",
    "Other": "bg-indigo-500 border-indigo-500"
};

const categoryLabels: Record<string, string> = {
    "Academic": "calendar_academic_deadlines",
    "Holiday": "calendar_holidays",
    "Campus": "calendar_campus_events",
    "Sports": "calendar_sports",
    "Arts": "calendar_arts_culture"
};

const CalendarIndex = () => {
    const { get } = useCopy();
    const { language } = useLanguage();
    const { data: events, loading } = useGoogleSheetsData<EventData>({ sheetName: "Events" });
    const [view, setView] = useState<"month" | "list">("month");
    const [currentDate, setCurrentDate] = useState(new Date());
    const [searchQuery, setSearchQuery] = useState("");
    const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({
        Academic: true,
        Holiday: true,
        Campus: true,
        Sports: true,
        Arts: true,
    });

    const now = new Date();

    // Month navigation
    const goToPreviousMonth = () => {
        setCurrentDate(prev => {
            const d = new Date(prev);
            d.setMonth(d.getMonth() - 1);
            return d;
        });
    };

    const goToNextMonth = () => {
        setCurrentDate(prev => {
            const d = new Date(prev);
            d.setMonth(d.getMonth() + 1);
            return d;
        });
    };

    const goToToday = () => {
        setCurrentDate(new Date());
    };

    const currentMonthLabel = currentDate.toLocaleString(language === "ru" ? "ru" : language === "kk" ? "kk" : "en-US", { month: "long", year: "numeric" });

    // Toggle category filter
    const toggleFilter = (cat: string) => {
        setActiveFilters(prev => ({ ...prev, [cat]: !prev[cat] }));
    };

    // Filtered events based on category and search
    const filteredEvents = useMemo(() => {
        return events.filter(ev => {
            const catMatch = !ev.category || activeFilters[ev.category] !== false;
            const title = pickLocalized(ev, "title", language, "");
            const searchMatch = !searchQuery || title.toLowerCase().includes(searchQuery.toLowerCase());
            return catMatch && searchMatch;
        });
    }, [events, activeFilters, searchQuery, language]);

    // Featured highlights
    const featuredHighlights = filteredEvents
        .filter(ev => ev.category === "Academic" || ev.category === "Holiday")
        .slice(0, 4);

    // Upcoming events
    const upcomingEvents = filteredEvents
        .filter(ev => new Date(ev.date_start || "") >= now)
        .sort((a, b) => new Date(a.date_start || "").getTime() - new Date(b.date_start || "").getTime())
        .slice(0, 3);

    // Calendar export helper
    const handleExport = () => {
        const icsEvents = events.map(ev => {
            const start = new Date(ev.date_start || "");
            const end = ev.date_end ? new Date(ev.date_end) : start;
            const title = pickLocalized(ev, "title", language, "Event");
            return `BEGIN:VEVENT\nDTSTART:${start.toISOString().replace(/[-:]/g, '').split('.')[0]}Z\nDTEND:${end.toISOString().replace(/[-:]/g, '').split('.')[0]}Z\nSUMMARY:${title}\nLOCATION:${ev.location || ''}\nEND:VEVENT`;
        }).join('\n');

        const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//JIHC//Calendar//EN\n${icsEvents}\nEND:VCALENDAR`;
        const blob = new Blob([ics], { type: 'text/calendar' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'jihc-calendar.ics';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleSubscribe = () => {
        // Copy a subscribe URL to clipboard
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert(language === 'ru' ? 'Ссылка скопирована!' : language === 'kk' ? 'Сілтеме көшірілді!' : 'Calendar link copied to clipboard!');
        }).catch(() => {
            alert(language === 'ru' ? 'Ссылка: ' + url : 'Calendar URL: ' + url);
        });
    };

    const renderMonthGrid = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        const dayNames = language === "ru"
            ? ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"]
            : language === "kk"
                ? ["Жс", "Дс", "Сс", "Ср", "Бс", "Жм", "Сн"]
                : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        // Build grid cells
        const cells: { day: number; isCurrentMonth: boolean }[] = [];

        // Previous month trailing days
        for (let i = firstDayOfMonth - 1; i >= 0; i--) {
            cells.push({ day: daysInPrevMonth - i, isCurrentMonth: false });
        }

        // Current month days
        for (let d = 1; d <= daysInMonth; d++) {
            cells.push({ day: d, isCurrentMonth: true });
        }

        // Next month leading days to fill 35 or 42 cells
        const totalCells = cells.length <= 35 ? 35 : 42;
        let nextDay = 1;
        while (cells.length < totalCells) {
            cells.push({ day: nextDay++, isCurrentMonth: false });
        }

        return (
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-border overflow-hidden">
                <div className="grid grid-cols-7 border-b border-border bg-slate-50 dark:bg-slate-800/50">
                    {dayNames.map(day => (
                        <div key={day} className="py-3 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                            {day}
                        </div>
                    ))}
                </div>
                <div className={`grid grid-cols-7 ${totalCells === 42 ? 'grid-rows-6' : 'grid-rows-5'}`} style={{ minHeight: '600px' }}>
                    {cells.map((cell, i) => {
                        const isToday = cell.isCurrentMonth && cell.day === now.getDate() && month === now.getMonth() && year === now.getFullYear();

                        const dayEvents = cell.isCurrentMonth
                            ? filteredEvents.filter(ev => {
                                const d = new Date(ev.date_start || "");
                                return d.getDate() === cell.day && d.getMonth() === month && d.getFullYear() === year;
                            }).slice(0, 2)
                            : [];

                        return (
                            <div key={i} className={`border-b border-r border-border/50 p-2 min-h-[100px] transition-colors group relative ${!cell.isCurrentMonth ? 'opacity-40' : ''} ${isToday ? 'bg-primary/5 ring-1 ring-inset ring-primary/20' : 'hover:bg-slate-50 dark:hover:bg-slate-800/30'}`}>
                                <div className="flex justify-between items-start">
                                    <span className={`text-sm font-medium ${isToday ? 'w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center -mt-1 -ml-1' : 'text-foreground'}`}>
                                        {cell.day}
                                    </span>
                                    {isToday && <span className="text-[10px] font-bold text-primary uppercase mr-1 hidden md:block">{get("calendar_today")}</span>}
                                </div>
                                <div className="mt-2 space-y-1">
                                    {dayEvents.map((ev, idx) => (
                                        <Link
                                            key={idx}
                                            to={`/calendar/${ev.id}`}
                                            className={`block border-l-2 px-2 py-1 rounded-r-md truncate text-[10px] md:text-xs font-medium hover:opacity-80 transition-opacity ${ev.category ? categoryColors[ev.category] || "border-primary bg-primary/10 text-primary" : "border-primary bg-primary/10 text-primary"}`}
                                        >
                                            {pickLocalized(ev, "title", language, "")}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <PageSkeleton
            title="calendar_title"
            description="calendar_desc"
            breadcrumbs={[{ label: get("calendar_breadcrumb") }]}
        >
            <div className="space-y-24">
                {/* Featured Highlights (Pinned Photo Element Style) */}
                <section className="relative py-20 bg-primary/5 rounded-[3rem] overflow-hidden -mt-8">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full -mr-48 -mt-48 blur-3xl" />
                    <div className="container mx-auto px-4 relative z-10">
                        <div className="max-w-2xl mb-12">
                            <h3 className="text-primary font-bold uppercase tracking-widest text-sm mb-3">
                                {get("calendar_upcoming")}
                            </h3>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
                                {get("calendar_featured_title")}
                            </h2>
                            <p className="text-muted-foreground text-lg italic">
                                {get("calendar_featured_subtitle")}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                            {featuredHighlights.map((ev, i) => {
                                const d = new Date(ev.date_start || "");
                                return (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        className="group"
                                    >
                                        <Link to={`/calendar/${ev.id}`} className="block shadow-xl p-8 rounded-[2rem] h-full flex flex-col items-start text-left border border-border/50 group-hover:border-primary/30 transition-all duration-500 bg-white dark:bg-slate-800 hover:-translate-y-1">
                                            <span className="text-4xl font-black text-slate-100 dark:text-slate-700/50 mb-4 block group-hover:text-primary/20 transition-colors">
                                                {d.getDate() < 10 ? `0${d.getDate()}` : d.getDate()}
                                            </span>
                                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                                <CalendarIcon className="w-6 h-6" />
                                            </div>
                                            <h4 className="text-lg font-bold text-foreground mb-2 line-clamp-2">{pickLocalized(ev, "title", language, "")}</h4>
                                            <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                                                {pickLocalized(ev, "description", language, "")}
                                            </p>
                                        </Link>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <div className="container mx-auto px-4 lg:px-6">
                    {/* Toolbar */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-border p-4 mb-8 flex flex-col lg:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-start">
                            <Button variant="secondary" size="sm" className="rounded-xl px-6" onClick={goToToday}>{get("calendar_today")}</Button>
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="icon" className="rounded-full" onClick={goToPreviousMonth}><ChevronLeft className="w-5 h-5" /></Button>
                                <h2 className="text-xl font-bold text-foreground min-w-[160px] text-center capitalize">{currentMonthLabel}</h2>
                                <Button variant="ghost" size="icon" className="rounded-full" onClick={goToNextMonth}><ChevronRight className="w-5 h-5" /></Button>
                            </div>
                        </div>

                        <div className="relative w-full lg:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <input
                                className="w-full py-2.5 pl-10 pr-4 text-sm bg-slate-50 dark:bg-slate-800 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                                placeholder={get("calendar_search_placeholder")}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl w-full lg:w-auto">
                            <Button
                                onClick={() => setView("month")}
                                variant={view === "month" ? "default" : "ghost"}
                                size="sm"
                                className={`flex-1 rounded-lg gap-2 ${view === "month" ? "shadow-sm" : ""}`}
                            >
                                <LayoutGrid className="w-4 h-4" /> {get("calendar_month")}
                            </Button>
                            <Button
                                onClick={() => setView("list")}
                                variant={view === "list" ? "default" : "ghost"}
                                size="sm"
                                className={`flex-1 rounded-lg gap-2 ${view === "list" ? "shadow-sm" : ""}`}
                            >
                                <List className="w-4 h-4" /> {get("calendar_list")}
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Sidebar Filters */}
                        <aside className="lg:col-span-3 space-y-8">
                            <Link to="/college/contacts">
                                <Button className="w-full bg-primary py-7 rounded-2xl font-bold gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-lg">
                                    <Plus className="w-6 h-6" /> {get("calendar_submit_event")}
                                </Button>
                            </Link>

                            <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-border p-6 lg:p-8">
                                <h3 className="text-foreground font-bold mb-6 flex items-center gap-2">
                                    <Filter className="w-5 h-5 text-primary" /> {get("calendar_filters")}
                                </h3>
                                <div className="space-y-4">
                                    {Object.entries(categoryLabels).map(([cat, label]) => (
                                        <div
                                            key={cat}
                                            className="flex items-center space-x-3 group cursor-pointer"
                                            onClick={() => toggleFilter(cat)}
                                        >
                                            <Checkbox
                                                id={cat}
                                                checked={activeFilters[cat] !== false}
                                                onCheckedChange={() => toggleFilter(cat)}
                                                className="w-5 h-5 rounded-md"
                                            />
                                            <label htmlFor={cat} className="flex-1 text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors cursor-pointer capitalize">
                                                {get(label) || cat}
                                            </label>
                                            <div className={`w-3 h-3 rounded-full ${categoryColors[cat]?.split(' ')[0] || "bg-primary"}`} />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-[2rem] shadow-sm border border-border p-8 hidden lg:block overflow-hidden relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                                <h3 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6">
                                    {get("calendar_upcoming")}
                                </h3>
                                <div className="space-y-6 relative z-10">
                                    {upcomingEvents.map((ev, i) => {
                                        const d = new Date(ev.date_start || "");
                                        return (
                                            <Link key={i} to={`/calendar/${ev.id}`} className="flex gap-4 group">
                                                <div className="flex flex-col items-center justify-center bg-primary/5 rounded-2xl w-14 h-14 min-w-[3.5rem] group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                                    <span className="text-[10px] font-bold uppercase opacity-60">
                                                        {d.toLocaleString('en', { month: 'short' })}
                                                    </span>
                                                    <span className="text-lg font-black leading-none">{d.getDate()}</span>
                                                </div>
                                                <div className="pt-1">
                                                    <h4 className="text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors line-clamp-2">
                                                        {pickLocalized(ev, "title", language, "")}
                                                    </h4>
                                                    <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                                                        <Clock className="w-3 h-3" /> {d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </p>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                                <Button variant="link" className="mt-8 p-0 h-auto text-primary font-bold group gap-2 text-sm" onClick={() => setView("list")}>
                                    {get("calendar_view_all_upcoming")} <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </div>
                        </aside>

                        {/* Calendar Grid / List */}
                        <div className="lg:col-span-9">
                            {loading ? (
                                <ShimmerCard variant="default" count={6} />
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5 }}
                                    key={`${view}-${currentDate.getMonth()}-${currentDate.getFullYear()}`}
                                >
                                    {view === "month" ? renderMonthGrid() : (
                                        <div className="space-y-4">
                                            {filteredEvents.length === 0 && (
                                                <div className="text-center py-16 text-muted-foreground">
                                                    {language === 'ru' ? 'Событий не найдено' : language === 'kk' ? 'Оқиғалар табылмады' : 'No events found'}
                                                </div>
                                            )}
                                            {filteredEvents.map((ev, i) => (
                                                <Link key={i} to={`/calendar/${ev.id}`} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-border flex items-center gap-6 hover:shadow-lg hover:border-primary/30 transition-all group block">
                                                    <div className="w-16 h-16 rounded-xl bg-primary/5 flex flex-col items-center justify-center text-primary border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                                                        <span className="text-[10px] font-bold uppercase">{new Date(ev.date_start || "").toLocaleString('en', { month: 'short' })}</span>
                                                        <span className="text-2xl font-black leading-none">{new Date(ev.date_start || "").getDate()}</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{pickLocalized(ev, "title", language, "")}</h3>
                                                        <div className="flex gap-4 mt-2">
                                                            <span className="text-sm text-muted-foreground flex items-center gap-1.5"><Clock className="w-4 h-4" /> {new Date(ev.date_start || "").toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                            <span className="text-sm text-muted-foreground flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {ev.location || "Main Campus"}</span>
                                                        </div>
                                                    </div>
                                                    <div className="p-4 rounded-full bg-slate-100 dark:bg-white/5 text-slate-400 group-hover:bg-primary group-hover:text-white transition-all">
                                                        <ArrowRight className="w-5 h-5" />
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Export / Subscribe (Bottom Actions) */}
                    <div className="mt-16 flex flex-wrap justify-center gap-4">
                        <Button
                            variant="outline"
                            className="rounded-xl px-10 py-6 gap-3 text-lg font-bold border-2 hover:bg-slate-50 active:scale-95 transition-all"
                            onClick={handleExport}
                        >
                            <Share2 className="w-6 h-6 text-primary" /> {get("calendar_export")}
                        </Button>
                        <Button
                            variant="outline"
                            className="rounded-xl px-10 py-6 gap-3 text-lg font-bold border-2 hover:bg-slate-50 active:scale-95 transition-all"
                            onClick={handleSubscribe}
                        >
                            <Rss className="w-6 h-6 text-amber-500" /> {get("calendar_subscribe")}
                        </Button>
                    </div>
                </div>
            </div>
        </PageSkeleton>
    );
};

export default CalendarIndex;
