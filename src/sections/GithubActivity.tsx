import { useEffect, useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";
import { ArrowUpRight, Github, GitBranch, ExternalLink } from "lucide-react";

interface RepoInfo {
  name: string;
  html_url: string;
  language: string | null;
  description: string | null;
}

export default function GithubActivity() {
  const [repos, setRepos] = useState<RepoInfo[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("https://api.github.com/users/tuashar0506/repos?sort=pushed&per_page=4")
      .then((response) => {
        if (!response.ok) throw new Error("GitHub response");
        return response.json() as Promise<RepoInfo[]>;
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data)) setRepos(data.filter((repo) => !repo.name.toLowerCase().includes("personalport")).slice(0, 3));
      })
      .catch(() => undefined)
      .finally(() => { if (!cancelled) setLoaded(true); });
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="github" className="section-block github-section">
      <div className="page-wrap">
        <SectionHeading index="07" tag="OPEN SOURCE TRAIL" title="Notes from GitHub" />
        <div className="github-feature reveal">
          <div className="github-profile-card">
            <div className="github-logo"><Github size={25} /></div>
            <span className="github-label">PUBLIC PROFILE</span>
            <h3>@{profile.handle}</h3>
            <p>Projects, coursework, and practice code collected in one place.</p>
            <a href={profile.github} target="_blank" rel="noreferrer">Visit profile <ArrowUpRight size={15} /></a>
          </div>
          <div className="github-repos">
            <div className="repo-heading"><span>RECENT REPOSITORIES</span><span className="repo-live"><i />{loaded ? "LIVE PUBLIC DATA" : "FETCHING"}</span></div>
            {repos.length ? repos.map((repo, index) => (
              <a className="repo-row" href={repo.html_url} target="_blank" rel="noreferrer" key={repo.name}>
                <span className="repo-index">0{index + 1}</span>
                <span className="repo-info"><strong>{repo.name}</strong><small>{repo.description || "Open repository"}</small></span>
                <span className="repo-language"><GitBranch size={13} />{repo.language || "Project"}</span>
                <ExternalLink size={14} className="repo-arrow" />
              </a>
            )) : <p className="github-empty">{loaded ? "The live list is unavailable right now. Browse the profile to see all public work." : "Loading public repositories…"}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
