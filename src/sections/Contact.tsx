import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";
import { ArrowUpRight, Github, Linkedin, MoveUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section-block contact-section">
      <div className="page-wrap">
        <div className="contact-panel reveal">
          <div className="contact-glow" />
          <SectionHeading index="05" tag="START A CONVERSATION" title="Let’s connect" />
          <p className="contact-copy">I’m open to part-time IT roles, internships, and learning with people who care about building safer technology.</p>
          <div className="contact-actions">
            <a className="button-primary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> Connect on LinkedIn <ArrowUpRight size={15} /></a>
            <a className="button-secondary" href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> Explore GitHub <ArrowUpRight size={15} /></a>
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
