import type { AboutData, StatsData } from "@/types";

interface AboutProps {
  data: AboutData;
  /** Numbers and proof line under the bio. Optional: the dashboard preview leaves it out. */
  stats?: StatsData;
}

export default function About({ data, stats }: AboutProps) {
  const hasTools = data.tools && data.tools.length > 0;
  const paragraphs = data.description
    .split(/\r?\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <section className="section" id="sec-1" aria-label="About">
      <div className="section-content">
        <div className="about-grid">
          <div className="about-img-wrap">
            <div className="about-img-frame">
              <img id="dyn-about-img" src={data.image || "/images/placeholder.jpg"} alt="Omar Khalil" />
            </div>
            <div className="about-img-deco" />
            {data.experience && (
              <div className="about-badge">
                <div className="about-badge-experience" id="dyn-about-exp">
                  {data.experience}
                </div>
                <div className="about-badge-label">Years</div>
              </div>
            )}
          </div>
          <div>
            <div className="section-label" id="dyn-about-label">{data.label}</div>
            <h2
              className="about-title"
              id="dyn-about-title"
              dangerouslySetInnerHTML={{ __html: data.title }}
            />
            {paragraphs.map((p, i) => (
              <p className="about-desc" key={i}>
                {p}
              </p>
            ))}
            <div className="skill-pills" id="dyn-about-skills">
              {data.skills.map((skill) => (
                <span className="skill-pill" key={skill}>{skill.trim()}</span>
              ))}
            </div>
            {hasTools && (
              <div className="skill-pills about-tools" id="dyn-about-tools">
                {data.tools.map((tool) => (
                  <span className="skill-pill tool-pill" key={tool}>{tool.trim()}</span>
                ))}
              </div>
            )}
          </div>
        </div>

        {stats && (stats.cards.length > 0 || stats.note) && (
          <div className="proof-wrap" id="stats">
            {stats.title && <h2 className="section-title proof-title">{stats.title}</h2>}
            {stats.cards.length > 0 && (
              <div className="stats-grid proof-stats">
                {stats.cards.map((c, i) => (
                  <div className="stat-card" key={i}>
                    <div className="stat-num">{c.number}</div>
                    <div className="stat-label">{c.label}</div>
                  </div>
                ))}
              </div>
            )}
            {stats.note && (
              <p className="proof-line" dangerouslySetInnerHTML={{ __html: stats.note }} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
