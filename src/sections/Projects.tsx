import { useMemo, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";
import { ArrowUpRight, ChevronDown, Github, Search, Shield, Network, Code2 } from "lucide-react";

const filters = ["all", "security", "network", "development"];
const categoryIcon: Record<string, React.ReactNode> = {
  security: <Shield size={16} />,
  defense: <Shield size={16} />,
  network: <Network size={16} />,
  development: <Code2 size={16} />,
};

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const visible = useMemo(() => projects.filter((project) => {
    const matchesCategory = filter === "all" || project.category === filter || (filter === "security" && project.category === "defense");
    const matchesQuery = `${project.name} ${project.description} ${project.tech.join(" ")}`.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  }), [filter, query]);

  return (
    <section id="projects" className="section-block projects-section">
      <div className="page-wrap">
        <SectionHeading index="03" tag="SELECTED WORK" title="Built by learning" />
        <div className="projects-intro reveal"><p>Project builds and guided labs, with source links and concise notes on the work behind each one.</p><a className="text-link" href="https://github.com/tuashar0506?tab=repositories" target="_blank" rel="noreferrer">Browse GitHub <ArrowUpRight size={15} /></a></div>
        <div className="project-toolbar reveal">
          <div className="project-filters" aria-label="Filter projects">
            {filters.map((item) => <button key={item} className={filter === item ? "active" : ""} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item === "all" ? "All work" : item}</button>)}
          </div>
          <label className="project-search"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a project" aria-label="Search projects" /></label>
        </div>
        <div className="projects-grid">
          {visible.map((project) => (
            <article className="project-card reveal" key={project.name}>
              <div className="project-card-art" data-kind={project.category}>
                <div className="project-art-grid" />
                <span className="project-number">{project.number}</span>
                {project.repo && <span className="project-source-badge"><Github size={11} /> SOURCE</span>}
                <span className="project-art-symbol">{categoryIcon[project.category]}</span>
                <span className="project-art-word">{project.category === "network" ? "TOPOLOGY" : project.category === "development" ? "BUILD" : "SECURITY"}</span>
              </div>
              <div className="project-card-body">
                <div className="project-type"><span>{categoryIcon[project.category]}</span>{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.tech.map((technology) => <span key={technology}>{technology}</span>)}</div>
                <details className="project-details">
                  <summary><span>Project highlights</span><ChevronDown size={14} aria-hidden="true" /></summary>
                  <ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
                </details>
                {project.repo ? <a className="project-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={15} /> View repository <ArrowUpRight size={14} /></a> : <span className="project-note">{project.context ?? "COURSEWORK PROJECT"}</span>}
              </div>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="empty-search">No projects match that search. Try another word.</p>}
      </div>
    </section>
  );
}
