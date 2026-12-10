import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MoveUpRight, Share2 } from "lucide-react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setActionMessage("Email copied to clipboard.");
      window.setTimeout(() => {
        setCopied(false);
        setActionMessage("");
      }, 2400);
    } catch {
      setCopied(false);
      setActionMessage("Copy is unavailable here. Select the address or use the email link.");
    }
  };

  const sharePortfolio = async () => {
    const shareData = {
      title: "Tushar Pradhan | Cybersecurity Portfolio",
      text: "Explore my cybersecurity portfolio and projects.",
      url: window.location.origin,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setActionMessage("Portfolio shared.");
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      setActionMessage("Portfolio link copied to clipboard.");
    } catch {
      setActionMessage("Sharing is unavailable here. Copy the website address from your browser.");
    }
  };

  return (
    <section id="contact" className="section-block contact-section">
      <div className="page-wrap">
        <div className="contact-panel reveal">
          <div className="contact-glow" />
          <SectionHeading index="08" tag="START A CONVERSATION" title="Let’s connect" />
          <p className="contact-copy">I’m open to part-time IT roles, internships, and learning with people who care about building safer technology.</p>
          <div className="contact-email-row">
            <span className="contact-email-icon"><Mail size={18} /></span>
            <div className="contact-email-details">
              <span className="contact-email-label">EMAIL CONTACT</span>
              <a href={`mailto:${profile.email}?subject=Portfolio%20inquiry`}>{profile.email}</a>
            </div>
            <button className="contact-copy-button" type="button" onClick={copyEmail} aria-label={copied ? "Email copied" : "Copy email address"} title={copied ? "Email copied" : "Copy email address"}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <p className="contact-copy-status" role="status" aria-live="polite">{actionMessage}</p>
          <div className="contact-actions">
            <a className="button-primary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> Connect on LinkedIn <ArrowUpRight size={15} /></a>
            <a className="button-secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> Explore GitHub <ArrowUpRight size={15} /></a>
            <button className="button-secondary button-share" type="button" onClick={sharePortfolio}><Share2 size={16} /> Share portfolio</button>
          </div>
          <div className="contact-bottom"><span><i /> {profile.status}</span><MoveUpRight size={17} /></div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-inner">
        <a href="#home" className="footer-brand"><span className="brand-monogram">TP</span><span>Tushar Pradhan</span></a>
        <p>Built with curiosity in Nepal <span>✳</span> © {new Date().getFullYear()}</p>
        <a className="footer-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
      </div>
    </footer>
  );
}
