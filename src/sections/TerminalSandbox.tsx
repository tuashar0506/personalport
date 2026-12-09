import { useState } from "react";
import { Info, ShieldCheck, TerminalSquare } from "lucide-react";
import PortfolioTerminal from "@/components/PortfolioTerminal";
import SectionHeading from "@/components/SectionHeading";

type VisualMode = "violet" | "green" | "matrix";

const recipes = [
  { label: "Meet the portfolio", command: "cat about.txt" },
  { label: "Explore project files", command: "ls -la ~/projects" },
  { label: "See a static demo", command: "nmap --demo" },
];

export default function TerminalSandbox() {
  const [visualMode, setVisualMode] = useState<VisualMode>("violet");

  const navigate = (section: string) => {
    const aliases: Record<string, string> = {
      work: "projects",
      journey: "education",
      experience: "education",
      certificates: "credentials",
      resume: "cv",
      social: "contact",
      system: "terminal",
    };
    const target = aliases[section] ?? section;
    if (target === "cv") {
      window.location.assign("/resume.html");
      return;
    }
    document.getElementById(target)?.scrollIntoView({
      behavior: document.documentElement.dataset.motion === "off" ? "auto" : "smooth",
    });
  };

  const handleEffect = (effect: string) => {
    if (effect === "matrix-on") setVisualMode("matrix");
    else if (effect === "hack") setVisualMode("green");
    else if (effect === "matrix-off" || effect === "normal") setVisualMode("violet");
  };

  return (
    <section id="terminal" className="section-block terminal-experience" data-visual-mode={visualMode}>
      <div className="page-wrap">
        <SectionHeading index="06" tag="BROWSER-ONLY INTERACTIVE DEMO" title="A terminal with guardrails" />
        <div className="terminal-workspace">
          <div className="terminal-guide reveal">
            <span className="terminal-guide-label"><TerminalSquare size={15} /> PORTFOLIO SANDBOX</span>
            <h3>Type a command.<br /><em>Explore safely.</em></h3>
            <p>This is a small browser simulation with a virtual file system. It cannot run commands on your device or scan a real network.</p>
            <div className="command-recipes" aria-label="Suggested terminal commands">
              {recipes.map((recipe, index) => (
                <div key={recipe.command}>
                  <span>0{index + 1}</span>
                  <div><strong>{recipe.label}</strong><code>{recipe.command}</code></div>
                </div>
              ))}
            </div>
            <p className="terminal-safety-note"><ShieldCheck size={15} /> All network output is fixed demo text. Security testing belongs in owned or explicitly authorized labs.</p>
          </div>
          <div className="terminal-window-wrap reveal">
            <div className="terminal-window-caption"><span><i /> SESSION READY</span><span>READ-ONLY MODE</span></div>
            <PortfolioTerminal onNavigate={navigate} onEffect={handleEffect} />
            <div className="terminal-window-foot"><Info size={14} /><span>Try <code>help</code> for commands, or use the quick-command buttons below the prompt.</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
