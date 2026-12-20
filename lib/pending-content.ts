import type { Project, StatCard } from "@/types";

/**
 * New homepage copy, waiting to go into the database.
 *
 * The text below lives in Supabase (site_settings and statistics). The same
 * values are in supabase/content-update-2026-12.sql. Until that SQL has been
 * run, Vercel *preview* deployments show this copy so the new site can be
 * reviewed without touching the live database. Production always shows
 * whatever is in the database.
 *
 * After running the SQL, this file and its uses in load-site.ts can go.
 */
export function pendingContentEnabled(): boolean {
  return (
    process.env.VERCEL_ENV === "preview" ||
    process.env.SHOW_PENDING_CONTENT === "1"
  );
}

export const pendingSettings: Record<string, string> = {
  topbar_logo: "OK",

  home_pre: "Product & Motion Designer — Cairo",
  home_name: "Omar Khalil",
  home_role:
    "I craft <span>visuals</span> that live at the intersection of <span>design</span>, <span>motion</span> and <span>code</span>.",
  home_subtitle:
    "I design digital products, campaigns and motion for brands across Egypt and the Gulf, and I build the front end myself.",
  home_status: "",
  home_availability: "",
  home_meta: "Cairo, Egypt|Arabic & English|Next.js · React · TypeScript",
  hero_cta1_text: "See the work",
  hero_cta1_url: "/work",
  hero_cta1_style: "primary",
  hero_cta2_text: "Email me",
  hero_cta2_url: "mailto:oumar.salah@icloud.com",
  hero_cta2_style: "outline",

  about_experience: "+11",
  about_label: "About",
  about_title: 'Design and build,<br><span class="accent">one pair of hands.</span>',
  about_description:
    "I'm Omar, a product and multimedia designer. I work across product design, brand, motion and 3D, and I ship the front end myself: the live projects below run on Next.js, React and TypeScript with a Supabase CMS, not on a developer I handed them to.\n" +
    "That combination is the point. I can take a product from the first screen through the campaign that launches it, and answer for the build as well as the design. I work in Arabic and English.",
  about_skills:
    "Product Design,UI/UX,Design Systems,Brand Identity,Motion Graphics,3D / CGI,AI Creative,Front-end",
  about_tools:
    "Photoshop,Illustrator,After Effects,Premiere Pro,Blender,Figma,Next.js,Supabase",

  stats_label: "",
  stats_title: "",
  stats_note: "",

  cases_label: "Case studies",
  cases_title: "Three projects, in depth",
  cases_note: "Each case study opens with the problem, the constraints, the decisions and what shipped.",

  contact_label: "Contact",
  contact_title: "Let's talk",
  contact_subtitle:
    "I'm open to product design roles in Dublin, and to freelance work from Cairo. Send me the brief, the role or just a question.",
  contact_email: "oumar.salah@icloud.com",
};

export const pendingStatCards: StatCard[] = [
  { number: 11, label: "Years designing" },
  { number: 46, label: "Clients" },
  { number: 6, label: "Live products" },
];

/** Case-study settings for three projects, until the SQL sets them on the projects. */
export const pendingCaseStudies: Record<string, Partial<Project>> = {
  "viganium-loyalty-wallet": {
    caseStudy: true,
    caseStudyOrder: 1,
    caseStudyTitle: "Viganium Loyalty Wallet",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A loyalty wallet for a Saudi group of companies, designed and built alone in a few days. Working Apple and Google Wallet passes, not a mockup. Live.",
    hideRole: true,
  },
  "premium-portfolio-platform": {
    caseStudy: true,
    caseStudyOrder: 2,
    caseStudyTitle: "Portfolio platform with a CMS",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.",
  },
  "interactive-wedding-invitation": {
    caseStudy: true,
    caseStudyOrder: 3,
    caseStudyTitle: "Interactive wedding invitation",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A one-hand, one-page invitation that opens from a sealed envelope, with countdown, venue map and directions. Live.",
  },
};

/** Apply the pending case-study settings when no project has been marked yet. */
export function withPendingCaseStudies(projects: Project[]): Project[] {
  if (!pendingContentEnabled() || projects.some((p) => p.caseStudy)) return projects;
  return projects.map((p) => (pendingCaseStudies[p.slug] ? { ...p, ...pendingCaseStudies[p.slug] } : p));
}
