import { useEffect, useLayoutEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicePage from "./pages/Service";
import Work from "./pages/Work";
import Process from "./pages/Process";
import Blogs from "./pages/Blogs";
import Article from "./pages/Article";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.dataset.page = pathname === "/" ? "home" : "inner";
    const titles = {
      "/": "Cybix Lab — Creative Digital Agency",
      "/about": "About Us — Cybix Lab",
      "/work": "Work — Cybix Lab",
      "/process": "Process — Cybix Lab",
      "/blogs": "From the Studio — Cybix Lab",
      "/contact": "Let's Talk — Cybix Lab",
      "/privacy": "Privacy Policy — Cybix Lab",
      "/terms": "Terms & Condition — Cybix Lab",
    };
    document.title = titles[pathname] || (pathname.startsWith("/services") ? "Services — Cybix Lab" : "Cybix Lab");
  }, [pathname]);
  return null;
}

function useCanvasScale() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const width = Math.min(root.clientWidth, window.innerWidth || root.clientWidth);
      const isDesktop = width >= 1024;
      root.style.setProperty("--z", isDesktop ? String(width / 1920) : "1");
      root.dataset.viewport = isDesktop ? "desktop" : width >= 640 ? "tablet" : "phone";
    };
    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    return () => {
      window.removeEventListener("resize", apply);
      window.removeEventListener("orientationchange", apply);
    };
  }, []);
}

export default function App() {
  useCanvasScale();
  return (
    <>
      <ScrollToTop />
      <Header />
      <div className="page">
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/work" element={<Work />} />
            <Route path="/process" element={<Process />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<Article />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <WhatsAppFloat />
    </>
  );
}
