import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";
import mountainRider from "@/assets/mountain-rider.webp";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-orb hero-orb-one" aria-hidden="true" />
      <div className="hero-orb hero-orb-two" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner page-wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> CYBERSECURITY STUDENT <span className="eyebrow-slash">/</span> NEPAL</p>
          <h1 className="hero-title"><span className="hero-greeting">Hey, I’m</span><span className="hero-name">Tushar<span className="hero-name-period">.</span></span><span className="hero-lastname">Pradhan</span></h1>
          <p className="hero-lede">Learning how systems break so I can help make them safer.</p>
          <p className="hero-summary">I’m a third-year Ethical Hacking and Cybersecurity student exploring digital forensics, network security, and practical security testing.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button-secondary" href="/resume.html" target="_blank" rel="noreferrer">View my CV</a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-shadow" />
          <figure className="hero-photo-card">
            <img src={mountainRider} alt="A motorcyclist looking toward the Himalayan mountains" fetchPriority="high" />
            <div className="photo-topline"><span>FIELD NOTE / 001</span><span>NEPAL</span></div>
            <figcaption><span>Keep exploring.</span><span className="photo-caption-icon"><Sparkles size={15} /></span></figcaption>
          </figure>
          <div className="hero-sticker"><span>CURIOUS</span><span>BY</span><span>DEFAULT</span></div>
          <div className="hero-photo-note"><span className="note-line" /><span>LEARN · BUILD · SECURE</span></div>
          <div className="hero-count"><strong>01</strong><span>PORTFOLIO<br />EDITION</span></div>
        </div>
        <a href="#about" className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        <div className="hero-side-note" aria-hidden="true">SECURITY IS A PRACTICE, NOT A FINISH LINE</div>
      </div>
    </section>
  );
}
