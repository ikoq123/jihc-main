import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import { HelmetProvider } from "react-helmet-async";
import Layout from "@/components/layout/Layout";

// ─── Loading Fallback ──────────────────────────────────────────

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
      <p className="text-sm text-muted-foreground">Loading...</p>
    </div>
  </div>
);

// ─── Lazy-loaded Pages ─────────────────────────────────────────

const Index = lazy(() => import("@/pages/Index"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// College
const CollegeAbout = lazy(() => import("@/pages/college/About"));
const CollegeHistory = lazy(() => import("@/pages/college/History"));
const CollegeLeadership = lazy(() => import("@/pages/college/Leadership"));
const CollegeAccreditation = lazy(() => import("@/pages/college/Accreditation"));
const CollegeContacts = lazy(() => import("@/pages/college/Contacts"));

// Admissions
const Admissions = lazy(() => import("@/pages/admissions/Index"));
const AdmissionsRequirements = lazy(() => import("@/pages/admissions/Requirements"));
const AdmissionsExams = lazy(() => import("@/pages/admissions/Exams"));
const AdmissionsFees = lazy(() => import("@/pages/admissions/Fees"));
const AdmissionsFaq = lazy(() => import("@/pages/admissions/Faq"));

// Programs / Specialties
const Specialties = lazy(() => import("@/pages/specialties/Index"));
const SpecialtyDetail = lazy(() => import("@/pages/specialties/Detail"));

// Infrastructure
const Infrastructure = lazy(() => import("@/pages/infrastructure/Index"));
const InfrastructureDetail = lazy(() => import("@/pages/infrastructure/Detail"));

// Students
const Students = lazy(() => import("@/pages/students/Index"));
const StudentsSchedule = lazy(() => import("@/pages/students/Schedule"));
const StudentsLibrary = lazy(() => import("@/pages/students/Library"));
const StudentsClubs = lazy(() => import("@/pages/students/Clubs"));

// Parents
const Parents = lazy(() => import("@/pages/parents/Index"));
const ParentsFaq = lazy(() => import("@/pages/parents/Faq"));

// Employers
const Employers = lazy(() => import("@/pages/employers/Index"));
const EmployersVacancies = lazy(() => import("@/pages/employers/Vacancies"));

// Alumni
const Alumni = lazy(() => import("@/pages/alumni/Index"));
const AlumniStories = lazy(() => import("@/pages/alumni/Stories"));

// Calendar
const CalendarPage = lazy(() => import("@/pages/calendar/Index"));
const EventDetail = lazy(() => import("@/pages/calendar/Detail"));

// News
const NewsPage = lazy(() => import("@/pages/news/Index"));
const NewsDetail = lazy(() => import("@/pages/news/Detail"));

// Standalone pages
const Documents = lazy(() => import("@/pages/Documents"));
const Search = lazy(() => import("@/pages/Search"));

// ─── Query Client ──────────────────────────────────────────────

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30,   // 30 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

// ─── App ───────────────────────────────────────────────────────

const App = () => (
  <HelmetProvider>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Home */}
                  <Route path="/" element={<Index />} />

                  {/* College */}
                  <Route path="/college/about" element={<CollegeAbout />} />
                  <Route path="/college/history" element={<CollegeHistory />} />
                  <Route path="/college/leadership" element={<CollegeLeadership />} />
                  <Route path="/college/accreditation" element={<CollegeAccreditation />} />
                  <Route path="/college/contacts" element={<CollegeContacts />} />

                  {/* Admissions */}
                  <Route path="/admissions" element={<Admissions />} />
                  <Route path="/admissions/requirements" element={<AdmissionsRequirements />} />
                  <Route path="/admissions/exams" element={<AdmissionsExams />} />
                  <Route path="/admissions/fees" element={<AdmissionsFees />} />
                  <Route path="/admissions/faq" element={<AdmissionsFaq />} />

                  {/* Programs / Specialties */}
                  <Route path="/specialties" element={<Specialties />} />
                  <Route path="/specialties/:id" element={<SpecialtyDetail />} />

                  {/* Infrastructure */}
                  <Route path="/infrastructure" element={<Infrastructure />} />
                  <Route path="/infrastructure/:id" element={<InfrastructureDetail />} />

                  {/* Students */}
                  <Route path="/students" element={<Students />} />
                  <Route path="/students/schedule" element={<StudentsSchedule />} />
                  <Route path="/students/library" element={<StudentsLibrary />} />
                  <Route path="/students/clubs" element={<StudentsClubs />} />

                  {/* Parents */}
                  <Route path="/parents" element={<Parents />} />
                  <Route path="/parents/faq" element={<ParentsFaq />} />

                  {/* Employers */}
                  <Route path="/employers" element={<Employers />} />
                  <Route path="/employers/vacancies" element={<EmployersVacancies />} />

                  {/* Alumni */}
                  <Route path="/alumni" element={<Alumni />} />
                  <Route path="/alumni/success-stories" element={<AlumniStories />} />

                  {/* Calendar */}
                  <Route path="/calendar" element={<CalendarPage />} />
                  <Route path="/calendar/:id" element={<EventDetail />} />

                  {/* News */}
                  <Route path="/news" element={<NewsPage />} />
                  <Route path="/news/:id" element={<NewsDetail />} />

                  {/* Documents & Search */}
                  <Route path="/documents" element={<Documents />} />
                  <Route path="/search" element={<Search />} />

                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </HelmetProvider>
);

export default App;
