import SectionHeading from "@/components/SectionHeading";
import { certificates, socials } from "@/data/credentials";
import { ArrowUpRight, BadgeCheck, ExternalLink } from "lucide-react";

const verifiedCertificates = certificates.filter(
  (certificate) => certificate.recipient === "TUSHAR PRADHAN",
);

export default function Credentials() {
  return (
    <section id="credentials" className="section-block credentials-section">
      <div className="page-wrap">
        <SectionHeading index="05" tag="LEARNING PROOF" title="Credentials & practice" />
        <p className="section-intro reveal">
          A verified learning milestone, alongside the platforms where I continue building practical skills.
        </p>
        <div className="credentials-grid">
          {verifiedCertificates.map((certificate) => (
            <article className="credential-card reveal" key={certificate.id}>
              <a className="credential-image-link" href={certificate.url} target="_blank" rel="noreferrer" aria-label={`Open ${certificate.title} certificate`}>
                <img src={certificate.image} alt={`${certificate.title} certificate issued to Tushar Pradhan`} loading="lazy" />
                <span className="credential-image-action"><ExternalLink size={15} /> View certificate</span>
              </a>
              <div className="credential-content">
                <div className="credential-kicker"><BadgeCheck size={15} /> VERIFIED COMPLETION <span>{certificate.date}</span></div>
                <h3>{certificate.title}</h3>
                <p>{certificate.issuer} learning path <span>·</span> {certificate.duration}</p>
                <a className="credential-link" href={certificate.url} target="_blank" rel="noreferrer">Open credential <ArrowUpRight size={15} /></a>
              </div>
            </article>
          ))}
          <aside className="practice-card reveal">
            <div>
              <span className="practice-kicker">ONGOING HANDS-ON PRACTICE</span>
              <h3>Learning through labs</h3>
              <p>Explore the public profiles for current security learning and lab activity.</p>
            </div>
            <div className="practice-links">
              <a href={socials.tryhackme} target="_blank" rel="noreferrer"><span>TryHackMe</span><ArrowUpRight size={15} /></a>
              <a href={socials.hackthebox} target="_blank" rel="noreferrer"><span>Hack The Box</span><ArrowUpRight size={15} /></a>
            </div>
            <span className="practice-orbit" aria-hidden="true" />
          </aside>
        </div>
      </div>
    </section>
  );
}
