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

  home_pre: "SENIOR PRODUCT DESIGNER · CAIRO",
  home_name: "Omar Khalil",
  home_role:
    "I design digital products end to end: the flows, the interface, the design system behind it, and the front end that ships it.",
  home_subtitle:
    "Eleven years of product, brand and motion work for companies in Egypt and the Gulf. I work in Figma, in design systems that hold up as a product grows, and in Next.js, where I build the interface myself, so what I design is what goes live. Motion and 3D are how I make a product explain itself.",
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
    "I am a product designer who also ships. Eleven years of taking products from a first sketch to a live release: research and flows, interface design, the design system, the motion that explains an interaction, and the front end. I have done that inside a GIS company, inside a loyalty platform, and directly for clients across Egypt and the Gulf, usually as the only designer on the project. I am based in Cairo.",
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
    "I'm open to product design roles and to freelance work from Cairo. Send me the brief, the role or just a question.",
  contact_email: "oumar.salah@icloud.com",
};

export const pendingStatCards: StatCard[] = [
  { number: 11, label: "years designing products" },
  { number: 46, label: "clients" },
  { number: 6, label: "products shipped and live" },
];

/** The six capability cards, in their current order (titles and bodies only; icons stay). */
export const pendingServices: { name: string; desc: string }[] = [
  { name: "Product Design", desc: "Flows, wireframes, interface design and interactive prototypes for web and mobile products. I take a feature from the problem to a tested, buildable design." },
  { name: "Design Systems", desc: "Component libraries, tokens and documentation that keep a product consistent as more people design and build on it. Built in Figma and handed over with the specs an engineer needs." },
  { name: "Front-end Build", desc: "I build the interface I design in Next.js and React, including responsive layouts, animation and handoff. Nothing is lost between the file and the live product." },
  { name: "Motion & Interaction", desc: "Micro-interactions, animated prototypes and product films that show how a feature works. Motion used to explain, not to decorate." },
  { name: "Brand Identity", desc: "Logo, type, colour and the guidelines that hold a brand together across product, campaign and social." },
  { name: "3D, CGI & AI Content", desc: "Product renders, campaign visuals and AI-assisted content for launches, built from the same product model and brand assets as the interface." },
];

/** Marker left where only Omar can supply the fact. Kept as an HTML comment on the page. */
const omar = (question: string) => `<!-- [OMAR] question: ${question} -->`;

const TEMPLATE_HEADINGS = ["Problem", "Constraints", "Decisions and trade-offs", "What shipped", "Outcome"];
const templateSections = (project: string) =>
  TEMPLATE_HEADINGS.map((heading) => ({
    heading,
    body: omar(`${project}: what goes under "${heading}"?`),
  }));

/** Case-study settings for three projects, until the SQL sets them on the projects. */
export const pendingCaseStudies: Record<string, Partial<Project>> = {
  "viganium-loyalty-wallet": {
    caseStudy: true,
    caseStudyOrder: 1,
    caseStudyTitle: "Viganium Loyalty Wallet",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A loyalty wallet for a Saudi group of companies, designed and built alone in a few days. Working Apple and Google Wallet passes, not a mockup.",
    hideRole: false,
    role: "Product design and build",
    caseStudyDuration: "A few days",
    caseStudyShipped: "Apple Wallet and Google Wallet passes",
    caseStudyTeam: "Solo",
    caseStudySections: [
      {
        heading: "Problem",
        body: "The client's businesses and partner venues each had their own customers and no shared reason to come back. A points card or an app would have asked the customer to download, register and remember something before the first visit. The wallet had to put a balance in a customer's hand at the counter, in the format their phone already opens.",
      },
      {
        heading: "Constraints",
        body: "The Apple Wallet and Google Wallet pass formats fix the layout, the fields, the image sizes and the ways a pass can update. There was no app, no login and no onboarding screen to explain the scheme. The points economy was set by the client's business, not by the design. One designer had a few days to design and build the pass.",
      },
      {
        heading: "Decisions and trade-offs",
        body: [
          "1. Design inside the pass format instead of mocking an app screen. A pass ships; an app screen would not. The cost: no custom navigation, so the balance and the brand had to carry a single fixed layout.",
          "2. Put the points balance where it is read first, with the brand and the venue behind it. The cost: less room for campaign artwork.",
          "3. Use one visual language across the Apple and Google passes, built to each platform's own layout rules. The cost: the two passes stay near-identical rather than optimised per platform.",
          "4. Leave settlement between the businesses to the client's operations. The cost: the design shows the balance and the redemption, not the money behind them.",
        ].join("\n"),
      },
      {
        heading: "What shipped",
        body: [
          "- An Apple Wallet pass and a Google Wallet pass for the loyalty wallet.",
          "- The points balance, the earn and redeem wording, and the brand treatment inside the pass.",
          "- The pass artwork at the sizes each platform accepts.",
          "- The pass built and delivered as a real wallet pass, not a mockup.",
        ].join("\n"),
      },
      {
        heading: "Outcome",
        body: [
          "A real Apple Wallet pass and a real Google Wallet pass, designed and built in a few days.",
          omar("Viganium rollout: how many businesses and partner venues accept the pass, and is it live?"),
        ].join("\n"),
      },
    ],
  },
  "premium-portfolio-platform": {
    caseStudy: true,
    caseStudyOrder: 2,
    caseStudyTitle: "Portfolio platform with a CMS",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.",
    hideRole: false,
    role: omar("Portfolio platform: your role?"),
    caseStudyDuration: omar("Portfolio platform: how long did it take?"),
    caseStudyShipped: omar("Portfolio platform: what shipped, in a few words?"),
    caseStudyTeam: omar("Portfolio platform: who else worked on it?"),
    caseStudySections: templateSections("Portfolio platform"),
  },
  "interactive-wedding-invitation": {
    caseStudy: true,
    caseStudyOrder: 3,
    caseStudyTitle: "Interactive wedding invitation",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A one-hand, one-page invitation that opens from a sealed envelope, with venue map and directions. Live.",
    hideRole: false,
    role: omar("Wedding invitation: your role?"),
    caseStudyDuration: omar("Wedding invitation: how long did it take?"),
    caseStudyShipped: omar("Wedding invitation: what shipped, in a few words?"),
    caseStudyTeam: omar("Wedding invitation: who else worked on it?"),
    caseStudySections: templateSections("Wedding invitation"),
    fullDescription:
      "This project reimagines the traditional wedding invitation as an immersive digital experience.\n\nThe experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.",
  },
};

/**
 * Viganium gallery: the two phone photos of the real pass (they show a raw
 * ISO expiry date, a name and a card number) are replaced by a sample pass.
 */
export const PASS_PHOTO_MATCH = "WhatsApp_Image_2026-07-19_at_3.15.";
export const samplePassCard = {
  lines: ["Sample pass", "1,250 points", "Expires 19 Jul 2029"],
  caption: "Pass preview, sample data",
};

/** Apply the pending case-study settings when no project has been marked yet. */
export function withPendingCaseStudies(projects: Project[]): Project[] {
  if (!pendingContentEnabled() || projects.some((p) => p.caseStudy)) return projects;
  return projects.map((p) => {
    const pending = pendingCaseStudies[p.slug];
    if (!pending) return p;
    const next = { ...p, ...pending };
    if (p.slug === "viganium-loyalty-wallet") {
      next.gallery = [
        {
          id: "sample-pass",
          projectId: p.id,
          mediaType: "card",
          mediaId: "",
          url: samplePassCard.lines.join("\n"),
          caption: samplePassCard.caption,
          thumbnailUrl: "",
          orderIndex: 0,
        },
        ...p.gallery.filter((g) => !g.url.includes(PASS_PHOTO_MATCH)),
      ];
    }
    return next;
  });
}
