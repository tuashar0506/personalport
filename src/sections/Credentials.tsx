import SectionHeading from "@/components/SectionHeading";
import { certificates, socials } from "@/data/credentials";
import { ArrowUpRight, BadgeCheck, ExternalLink, ShieldCheck } from "lucide-react";

const verifiedCertificates = certificates.filter(
  (certificate) => certificate.recipient === "TUSHAR PRADHAN",
);

export default function Credentials() {
  const featuredCertificate = verifiedCertificates.find((certificate) => certificate.featured);
  const otherCertificates = verifiedCertificates.filter((certificate) => !certificate.featured);

  return (
    <section id="credentials" className="section-block credentials-section">
      <div className="page-wrap">
        <SectionHeading index="05" tag="LEARNING PROOF" title="Credentials & practice" />
        <p className="section-intro reveal">
          Course completions and hands-on learning, with direct links to the original evidence.
        </p>
        <div className="credentials-grid">
          {featuredCertificate && (
            <article className="credential-card credential-card-featured reveal" key={featuredCertificate.id}>
              <a className="credential-image-link credential-featured-image" href={featuredCertificate.verificationUrl ?? featuredCertificate.url} target="_blank" rel="noreferrer" aria-label={`Verify the ${featuredCertificate.title} course completion`}>
                <img src={featuredCertificate.image} alt={`${featuredCertificate.title} course completion badge issued to Tushar Pradhan`} loading="lazy" />
                <span className="credential-image-action"><ExternalLink size={15} /> Verify certificate</span>
                <span className="credential-image-stamp">COGNITIVE EDGE <i /> 2026</span>
              </a>
              <div className="credential-content credential-featured-content">
                <div className="credential-kicker"><BadgeCheck size={15} /> FEATURED COURSE COMPLETION <span>{featuredCertificate.date}</span></div>
                <h3>{featuredCertificate.title}</h3>
                <h4>{featuredCertificate.courseTitle}</h4>
                <p className="credential-summary">{featuredCertificate.summary}</p>
                <div className="credential-highlights">
                  {featuredCertificate.highlights?.map((highlight) => <span key={highlight}>{highlight}</span>)}
                </div>
                <div className="credential-actions">
                  <a className="credential-link" href={featuredCertificate.verificationUrl ?? featuredCertificate.url} target="_blank" rel="noreferrer"><ShieldCheck size={15} /> Verify course completion <ArrowUpRight size={14} /></a>
                </div>
              </div>
            </article>
          )}
          {otherCertificates.map((certificate) => (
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
            <div className="practice-main">
              <span className="practice-orbit" aria-hidden="true" />
              <span className="practice-kicker">ONGOING HANDS-ON PRACTICE</span>
              <h3>Learning through labs</h3>
              <p>Follow current security learning and lab activity across the platforms I use for guided practice.</p>
            </div>
            <div className="practice-links">
              <a href={socials.tryhackme} target="_blank" rel="noreferrer"><span>TryHackMe</span><ArrowUpRight size={15} /></a>
              <a href={socials.hackthebox} target="_blank" rel="noreferrer"><span>Hack The Box</span><ArrowUpRight size={15} /></a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
