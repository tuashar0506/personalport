import SectionHeading from "@/components/SectionHeading";
import { about, profile } from "@/data/portfolio";
import { ArrowUpRight, GraduationCap, MapPin, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-block about-section">
      <div className="page-wrap">
        <SectionHeading index="01" tag="A LITTLE ABOUT ME" title="Curiosity is my starting point" />
        <div className="about-grid">
          <div className="about-statement reveal">
            <span className="quote-mark">“</span>
            <h3>Understand the system.<br /><em>Then help protect it.</em></h3>
            <a href="#projects" className="text-link">See what I’m learning <ArrowUpRight size={15} /></a>
          </div>
          <div className="about-copy reveal">
            {about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <div className="about-detail-card reveal">
            <div className="about-detail-top"><span className="detail-icon"><GraduationCap size={20} /></span><span className="detail-label">CURRENT CHAPTER</span></div>
            <strong>BSc Ethical Hacking<br />& Cybersecurity</strong>
            <span className="detail-foot">YEAR THREE · IN PROGRESS</span>
          </div>
          <div className="about-detail-card about-detail-accent reveal">
            <div className="about-detail-top"><span className="detail-icon"><ShieldCheck size={20} /></span><span className="detail-label">LOOKING FOR</span></div>
            <strong>Part-time IT work<br />or an internship</strong>
            <span className="detail-foot"><MapPin size={13} /> {profile.location.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
