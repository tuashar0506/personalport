import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export default function AppInstallNotice() {
  const [prompt, setPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    if (standalone || (navigator as Navigator & { standalone?: boolean }).standalone) {
      setInstalled(true);
    }

    const handlePrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstalled(true);
      setPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handlePrompt);
    window.addEventListener("appinstalled", handleInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handlePrompt);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const install = async () => {
    if (!prompt) return;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      setDismissed(true);
    } finally {
      setPrompt(null);
    }
  };

  if (!prompt || installed || dismissed) return null;

  return (
    <aside className="app-install-notice" aria-label="Install portfolio app">
      <span className="app-install-icon" aria-hidden="true"><Download size={17} /></span>
      <span className="app-install-copy"><strong>Keep this portfolio handy</strong><small>Install it for a quick, app-like visit.</small></span>
      <button className="app-install-action" type="button" onClick={install}>Install</button>
      <button className="app-install-dismiss" type="button" aria-label="Dismiss install suggestion" onClick={() => setDismissed(true)}><X size={16} /></button>
    </aside>
  );
}
