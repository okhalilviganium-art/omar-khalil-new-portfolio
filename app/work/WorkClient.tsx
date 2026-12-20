"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import type { Project } from "@/types";
import ImageWithFallback from "@/components/ui/ImageWithFallback";
import SiteFooter from "@/components/ui/SiteFooter";

interface Props {
  projects: Project[];
}

/**
 * The CMS has many overlapping category names ("Motion Design" and
 * "Motion Graphics", "Advertising" and "Advertisement"...). Visitors see
 * six groups instead. A category not listed here still shows under "All".
 */
const FILTER_GROUPS: { label: string; match: string[] }[] = [
  { label: "Product", match: ["product design", "ui/ux", "web design", "web development", "cms", "interactive design", "fintech", "customer experience", "vibe coding"] },
  { label: "Motion", match: ["motion design", "motion graphics", "gif design", "3d animation", "storytelling"] },
  { label: "CGI", match: ["cgi", "3d animation", "3d", "3d / cgi"] },
  { label: "Graphic", match: ["graphic design", "branding", "ai image generation"] },
  { label: "Social", match: ["social media", "social media design"] },
  { label: "Video", match: ["video editing", "video production", "commercial", "advertising", "advertisement", "ai content", "ai edit", "creative campaign"] },
];

function projectGroups(p: Project): Set<string> {
  const names = (p.categories?.length ? p.categories.map((c) => c.name) : [p.category])
    .filter(Boolean)
    .map((n) => n.trim().toLowerCase());
  const out = new Set<string>();
  for (const g of FILTER_GROUPS) {
    if (names.some((n) => g.match.includes(n))) out.add(g.label);
  }
  return out;
}

export default function WorkClient({ projects }: Props) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const groupsByProject = useMemo(() => {
    const m = new Map<string, Set<string>>();
    for (const p of projects) m.set(p.id, projectGroups(p));
    return m;
  }, [projects]);

  // Only offer groups that have at least one project.
  const categories = useMemo(
    () =>
      FILTER_GROUPS.map((g) => g.label).filter((label) =>
        projects.some((p) => groupsByProject.get(p.id)?.has(label))
      ),
    [projects, groupsByProject]
  );

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (search) {
        const q = search.toLowerCase();
        if (!p.title.toLowerCase().includes(q)) return false;
      }
      if (selectedCategory && !groupsByProject.get(p.id)?.has(selectedCategory)) return false;
      return true;
    });
  }, [projects, search, selectedCategory, groupsByProject]);

  return (
    <div className="work-page">
      <div className="work-page-grid-bg" />

      <nav className="work-nav" role="navigation" aria-label="Main navigation">
        <Link href="/" className="work-nav-logo" aria-label="Go to homepage">
          <span className="work-nav-logo-text">Omar Khalil</span>
        </Link>
        <Link href="/" className="work-nav-back">
          <i className="bi bi-arrow-left" /> Home
        </Link>
      </nav>

      <header className="work-hero" role="banner">
        <div className="work-hero-inner">
          <h1 className="work-hero-title">Selected Works</h1>
          <p className="work-hero-sub">
            Product design, motion, CGI, graphic and video work, {projects.length} projects in all.
          </p>
        </div>
      </header>

      <section className="work-filters" aria-label="Filter projects">
        <div className="work-filters-inner">
          <div className="work-search-wrap">
            <i className="bi bi-search work-search-icon" aria-hidden="true" />
            <input
              type="search"
              className="work-search"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search projects"
            />
          </div>

          <div className="work-filter-group" role="group" aria-label="Filter by category">
            <button
              className={`work-filter-btn ${selectedCategory === "" ? "active" : ""}`}
              onClick={() => setSelectedCategory("")}
              aria-pressed={selectedCategory === ""}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`work-filter-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      <main className="work-grid-section" role="main" id="main-content">
        <div className="work-grid">
          {filtered.length === 0 ? (
            <div className="work-empty">
              <i className="bi bi-search" aria-hidden="true" />
              <p>No projects match your filters.</p>
            </div>
          ) : (
            filtered.map((p, i) => {
              const catLabel = p.categories?.length
                ? p.categories[0].name
                : p.category || "";
              const thumb = p.img || "/images/placeholder.jpg";
              const hasVideo = p.gallery?.some((g) => g.mediaType === "video");

              return (
                <Link
                  key={p.id}
                  href={`/work/${p.slug}`}
                  className="work-card"
                  style={{ animationDelay: `${i * 0.06}s` }}
                  aria-label={`${p.title} — ${catLabel}`}
                >
                  <div className="work-card-img-wrap">
                    <ImageWithFallback
                      src={thumb}
                      alt={p.title}
                      loading="lazy"
                      className="work-card-img"
                    />
                    {hasVideo && (
                      <div className="work-video-badge">
                        <i className="bi bi-play-circle" /> Video
                      </div>
                    )}
                    <div className="work-card-overlay">
                      <span className="work-card-preview">
                        <i className="bi bi-arrow-up-right" /> Preview
                      </span>
                    </div>
                  </div>
                  <div className="work-card-body">
                    <div className="work-card-meta">
                      {catLabel && <span className="work-card-cat">{catLabel}</span>}
                      {p.year && <span className="work-card-year">{p.year}</span>}
                    </div>
                    <h2 className="work-card-title">{p.title}</h2>
                    {p.shortDescription && (
                      <p className="work-card-desc">
                        {p.shortDescription.length > 100
                          ? p.shortDescription.slice(0, 100) + "..."
                          : p.shortDescription}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </main>

      <footer className="work-footer" role="contentinfo">
        <Link href="/" className="work-footer-link">
          <i className="bi bi-arrow-left" /> Back to Home
        </Link>
      </footer>
      <SiteFooter />
    </div>
  );
}