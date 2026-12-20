/**
 * The three projects told in depth.
 *
 * `card` is what the homepage shows. `sections`, when filled in, replaces the
 * single "Overview" block on that project's page with the full story, in this
 * order: What it is, The problem, My role, Constraints, Decisions,
 * What shipped, Result. Leave `sections` empty and the page keeps its Overview.
 */
export interface CaseStudySection {
  heading: string;
  paragraphs: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  kicker: string;
  line: string;
  /** Hide the "Role" field on the project page (solo work, no title to claim). */
  hideRole?: boolean;
  sections: CaseStudySection[];
}

export const CASE_STUDY_ORDER = [
  "What it is",
  "The problem",
  "My role",
  "Constraints",
  "Decisions",
  "What shipped",
  "Result",
] as const;

export const caseStudies: CaseStudy[] = [
  {
    slug: "viganium-loyalty-wallet",
    title: "Viganium Loyalty Wallet",
    kicker: "Product design · 2026",
    line:
      "A loyalty wallet for a Saudi group of companies, designed and built alone in a few days. Working Apple and Google Wallet passes, not a mockup. Live.",
    hideRole: true,
    sections: [],
  },
  {
    slug: "premium-portfolio-platform",
    title: "Portfolio platform with a CMS",
    kicker: "Product design · 2026",
    line:
      "A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.",
    sections: [],
  },
  {
    slug: "interactive-wedding-invitation",
    title: "Interactive wedding invitation",
    kicker: "Product design · 2026",
    line:
      "A one-hand, one-page invitation that opens from a sealed envelope, with countdown, venue map and directions. Live.",
    sections: [],
  },
];

export const caseStudySlugs = new Set(caseStudies.map((c) => c.slug));

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
