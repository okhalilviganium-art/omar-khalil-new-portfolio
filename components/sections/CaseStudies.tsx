import Link from "next/link";
import type { CaseStudiesData } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

export default function CaseStudies({ data }: { data: CaseStudiesData }) {
  const { cards } = data;
  if (!cards.length) return null;

  return (
    <section className="section" id="sec-cases" aria-labelledby="cases-title">
      <div className="section-content cases-wrap">
        {data.label && <div className="section-label">{data.label}</div>}
        <h2 className="section-title" id="cases-title">{data.title || "Case studies"}</h2>
        <div className={`cs-grid cs-count-${Math.min(cards.length, 5)}`}>
          {cards.map((c) => (
            <Link className="cs-card" href={`/work/${c.slug}`} key={c.slug}>
              <div className="cs-img">
                <ImageWithFallback src={c.img || "/images/placeholder.jpg"} alt={c.title} loading="lazy" />
              </div>
              <div className="cs-body">
                {c.kicker && <div className="cs-kicker">{c.kicker}</div>}
                <h3 className="cs-title">{c.title}</h3>
                {c.line && <p className="cs-line">{c.line}</p>}
                <span className="cs-more">
                  Read the case study <i className="bi bi-arrow-right" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
        {data.note && <p className="cs-note">{data.note}</p>}
      </div>
    </section>
  );
}
