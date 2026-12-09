import SectionHeading from "@/components/SectionHeading";
import { education } from "@/data/portfolio";
import { ArrowUpRight, BookOpen, GraduationCap } from "lucide-react";

const studyAreas = ["Penetration Testing", "Web Security", "Applied Forensics", "Networking", "Operating Systems", "Cryptography", "Reverse Engineering"];

export default function Education() {
  return (
    <section id="education" className="section-block education-section">
      <div className="page-wrap">
        <SectionHeading index="04" tag="THE LEARNING PATH" title="Always in progress" />
        {education.map((item) => (
          <article className="education-card reveal" key={item.school}>
            <div className="education-icon"><GraduationCap size={27} /></div>
            <div className="education-main">
              <div className="education-heading"><div><span className="education-kicker">EDUCATION</span><h3>{item.program}</h3></div><span className="education-period">{item.period}</span></div>
              <p className="education-school">{item.school}</p>
              <p className="education-note">{item.note}</p>
            </div>
          </article>
        ))}
        <div className="study-areas reveal"><div className="study-areas-title"><BookOpen size={17} /><span>AREAS OF STUDY</span></div><div className="study-tags">{studyAreas.map((area) => <span key={area}>{area}</span>)}</div></div>
        <div className="journey-link reveal"><span>Follow the learning journey and code on GitHub.</span><a href="https://github.com/tuashar0506" target="_blank" rel="noreferrer">Visit profile <ArrowUpRight size={15} /></a></div>
      </div>
    </section>
  );
}
