import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { HomePage } from "./pages/HomePage";
import { AgencyPage } from "./pages/AgencyPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { NewsPage } from "./pages/NewsPage";
import { RecruitmentPage } from "./pages/RecruitmentPage";
import { ContactPage } from "./pages/ContactPage";

const routeTitles: Record<string, string> = {
  "/": "Home - SGA Architects",
  "/lagence": "Studio - SGA Architects",
  "/projets": "Projects - SGA Architects",
  "/actualites": "Reels & Updates - SGA Architects",
  "/contact": "Contact - SGA Architects",
  "/recrutement": "Careers - SGA Architects",
};

function ScrollAndInitTrigger() {
  const { pathname } = useLocation();
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement)?.closest("a");
      const href = anchor?.getAttribute("href");
      if (href && href.startsWith("/") && href !== window.location.pathname) {
        setTimeout(() => {
          window.location.href = href;
        }, 400);
      }
    };
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);
  useEffect(() => {
    document.body.classList.add("loaded");
    document.body.classList.remove("open", "changePage");
    document.body.style.opacity = "1";
    document.body.style.display = "";
    const mainEl = document.querySelector("main");
    if (mainEl) {
      (mainEl as HTMLElement).style.opacity = "1";
      (mainEl as HTMLElement).style.display = "";
    }
    document.querySelector("header")?.classList.remove("open");
    document.querySelector(".burger")?.classList.remove("open");
    const nav = document.querySelector("nav");
    if (nav) {
      nav.classList.remove("open", "changePage");
    }
    if (routeTitles[pathname]) {
      document.title = routeTitles[pathname];
    }
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("load"));
      window.dispatchEvent(new Event("scroll"));
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAndInitTrigger />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/lagence" element={<AgencyPage />} />
          <Route path="/projets" element={<ProjectsPage />} />
          <Route path="/projets/:slug" element={<ProjectDetailPage />} />
          <Route path="/actualites" element={<NewsPage />} />
          <Route path="/recrutement" element={<RecruitmentPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
