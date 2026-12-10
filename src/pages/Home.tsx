import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import Navbar from "@/sections/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Education from "@/sections/Education";
import Credentials from "@/sections/Credentials";
import TerminalSandbox from "@/sections/TerminalSandbox";
import GithubActivity from "@/sections/GithubActivity";
import Contact, { Footer } from "@/sections/Contact";
import AppInstallNotice from "@/components/AppInstallNotice";
import MouseEffects from "@/components/MouseEffects";
import "./portfolio.css";

type Theme = "dark" | "light";

function initialTheme(): Theme {
  try {
    return localStorage.getItem("tushar-portfolio-theme") === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export default function Home() {
  const ref = useReveal();
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("tushar-portfolio-theme", theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
      setShowTop(window.scrollY > 640);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="portfolio-shell">
      <MouseEffects />
      <div className="scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${progress / 100})` }} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))} />
      <main id="main-content">
        <Hero />
        <div className="marquee-strip" aria-label="Curiosity, security, and continuous learning">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} aria-hidden={i === 1 ? "true" : undefined}>
                <b>CURIOUS BY DEFAULT</b><i /> LEARN • BUILD • SECURE <i /> CYBERSECURITY / DIGITAL FORENSICS / NETWORKS <i />
              </span>
            ))}
          </div>
        </div>
        <About />
        <Skills />
        <Projects />
        <Education />
        <Credentials />
        <TerminalSandbox />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
      <AppInstallNotice />
      <button
        className={`back-to-top ${showTop ? "visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={18} />
      </button>
    </div>
  );
}
