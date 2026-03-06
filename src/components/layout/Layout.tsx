import { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";

interface LayoutProps {
    children: ReactNode;
}

/**
 * Shared layout wrapper for all pages.
 * Provides: Navbar, main content area, Footer, and UI utilities.
 */
const Layout = ({ children }: LayoutProps) => {
    return (
        <div className="min-h-screen flex flex-col">
            <ScrollProgress />
            <Navbar />
            <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-hidden">
                {children}
            </main>
            <Footer />
            <ScrollToTop />
        </div>
    );
};

export default Layout;
