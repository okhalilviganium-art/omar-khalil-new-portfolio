import Link from "next/link";
import type { CaseStudyCard } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

export default function CaseStudies({ cards }: { cards: CaseStudyCard[] }) {
  if (!cards.length) return null;

  return (
    <section className="section" id="sec-cases" aria-labelledby="cases-title">
      <div className="section-content cases-wrap">
        <div className="section-label">Case studies</div>
        <h2 className="section-title" id="cases-title">Three projects, in depth</h2>
        <div className="cs-grid">
          {cards.map((c) => (
            <Link className="cs-card" href={`/work/${c.slug}`} key={c.slug}>
              <div className="cs-img">
                <ImageWithFallback src={c.img || "/images/placeholder.jpg"} alt={c.title} loading="lazy" />
              </div>
              <div className="cs-body">
                <div className="cs-kicker">{c.kicker}</div>
                <h3 className="cs-title">{c.title}</h3>
                <p className="cs-line">{c.line}</p>
                <span className="cs-more">
                  Read the case study <i className="bi bi-arrow-right" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        <p className="cs-note">
          Each case study opens with the problem, the constraints, the decisions and what shipped.
        </p>
      </div>
    </section>
  );
}
