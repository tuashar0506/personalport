import SectionHeading from "@/components/SectionHeading";
import { skillGroups, tools } from "@/data/portfolio";
import { Code2, Crosshair, Database, Network, Shield, Wrench } from "lucide-react";

const icons: Record<string, React.ReactNode> = {
  code: <Code2 size={20} />,
  network: <Network size={20} />,
  target: <Crosshair size={20} />,
  shield: <Shield size={20} />,
  wrench: <Wrench size={20} />,
  database: <Database size={20} />,
};

export default function Skills() {
  return (
    <section id="skills" className="section-block skills-section">
      <div className="page-wrap">
        <SectionHeading index="02" tag="WHAT I’M BUILDING" title="Skills in progress" />
        <p className="section-intro reveal">A practical foundation built through coursework, lab exercises, and projects. I’m always learning the next layer.</p>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card reveal" key={group.label} style={{ transitionDelay: `${index * 70}ms` }}>
              <div className="skill-card-top"><span className="skill-icon">{icons[group.icon]}</span><span className="skill-level">{group.level}</span></div>
              <h3>{group.label}</h3>
              <ul>{group.items.map((item) => <li key={item}><span />{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="tool-cloud reveal"><span className="tool-cloud-label">IN MY TOOLKIT</span><div>{tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
      </div>
    </section>
  );
}
