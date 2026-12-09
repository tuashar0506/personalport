import { useEffect, useState } from "react";
import { ArrowUpRight, Award, Code2, FileText, FolderGit2, Github, GraduationCap, House, Menu, MessageCircle, Moon, Search, Sun, TerminalSquare, UserRound, X } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#credentials", label: "Credentials" },
  { href: "#education", label: "Journey" },
  { href: "#terminal", label: "Sandbox" },
];

const destinations = [
  { label: "Home", id: "home", icon: House, shortcut: "H" },
  { label: "About", id: "about", icon: UserRound, shortcut: "A" },
  { label: "Skills", id: "skills", icon: Code2, shortcut: "S" },
  { label: "Projects", id: "projects", icon: FolderGit2, shortcut: "P" },
  { label: "Education", id: "education", icon: GraduationCap, shortcut: "E" },
  { label: "Credentials", id: "credentials", icon: Award, shortcut: "C" },
  { label: "Interactive terminal", id: "terminal", icon: TerminalSquare, shortcut: "T" },
  { label: "GitHub activity", id: "github", icon: Github, shortcut: "G" },
  { label: "Contact", id: "contact", icon: MessageCircle, shortcut: "↵" },
];

export default function Navbar({
  theme,
  onToggleTheme,
}: {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  useEffect(() => {
    const openPalette = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", openPalette);
    return () => window.removeEventListener("keydown", openPalette);
  }, []);

  const navigateTo = (id: string) => {
    setPaletteOpen(false);
    setOpen(false);
    if (id === "cv") {
      window.location.assign("/resume.html");
      return;
    }
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({
        behavior: document.documentElement.dataset.motion === "off" ? "auto" : "smooth",
      });
    }, 30);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#home" className="brand-mark" onClick={() => setOpen(false)} aria-label="Tushar Pradhan home">
          <span className="brand-monogram">TP</span>
          <span className="brand-name">Tushar Pradhan<span>.</span></span>
        </a>
        <div className={`nav-links ${open ? "nav-open" : ""}`}>
          {links.map((link, i) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="nav-index">0{i + 1}</span>{link.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>
            Say hello <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="nav-tools">
          <button className="palette-trigger" onClick={() => setPaletteOpen(true)} aria-label="Open quick navigation" title="Quick navigation (Ctrl or Command + K)">
            <Search size={15} /><kbd>Ctrl K</kbd>
          </button>
          <button className="theme-toggle" onClick={onToggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="nav-resume" href="/resume.html" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? "Close navigation menu" : "Open navigation menu"}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>
      <CommandDialog open={paletteOpen} onOpenChange={setPaletteOpen} title="Quick navigation" description="Search the portfolio or jump to a section." className="portfolio-command-dialog" showCloseButton>
        <CommandInput className="portfolio-command-input" placeholder="Search sections and actions…" />
        <CommandList className="portfolio-command-list">
          <CommandEmpty>No matching sections.</CommandEmpty>
          <CommandGroup heading="Navigate">
            {destinations.map(({ label, id, icon: Icon, shortcut }) => (
              <CommandItem key={id} value={`${label} ${id}`} onSelect={() => navigateTo(id)} className="portfolio-command-item">
                <Icon size={16} /><span>{label}</span><CommandShortcut>{shortcut}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator className="portfolio-command-separator" />
          <CommandGroup heading="Quick actions">
            <CommandItem value="View CV résumé resume" onSelect={() => navigateTo("cv")} className="portfolio-command-item">
              <FileText size={16} /><span>View printable CV</span><CommandShortcut>↵</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <div className="palette-hint"><span>Move with ↑ ↓</span><span>Select with ↵</span><span>Close with Esc</span></div>
      </CommandDialog>
    </header>
  );
}
