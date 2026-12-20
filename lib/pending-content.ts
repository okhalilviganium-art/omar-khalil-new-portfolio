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
  hero_cta2_url: "mailto:omar.s.khalil@icloud.com",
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
  contact_email: "omar.s.khalil@icloud.com",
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

/** Case-study settings for three projects, until the SQL sets them on the projects. */
export const pendingCaseStudies: Record<string, Partial<Project>> = {
  gura: {
    caseStudy: true,
    caseStudyOrder: 1,
    caseStudyTitle: "Gura",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "Penta Global's spatial AI platform for government and infrastructure, explained in one scroll, with eleven recorded demos. Concept, design and build, alone. Live.",
    hideRole: false,
    role: "Concept, design and build",
    caseStudyDuration: "About a month",
    caseStudyShipped: "Live site at gura-global.ai",
    caseStudyTeam: "Solo",
    caseStudySections: [
      {
        heading: "Problem",
        body: "Gura is Penta Global's spatial AI platform for government and infrastructure, and it does five different jobs, from conversation to operational coordination. Most of the people it is sold to have never bought anything in this category, because the category did not have a name yet. The site had to explain a sovereign, on-premise platform in one scroll, show the product answering a question across their systems, and still give a skeptical evaluator a reason to book a demo.",
      },
      {
        heading: "Constraints",
        body: "I did the concept, the design and the build alone, with no developer to hand a file to. The buyers are government and utility teams, so every claim had to stay inside what the product does: customer-controlled deployment, data residency, and working with the GIS they already run. The recorded demos run four minutes each and had to work without sound, on a phone, in a meeting.",
      },
      {
        heading: "Decisions and trade-offs",
        body: [
          "One question, followed to the end. The home page is an eleven-step scroll, from the map and the question through filtering to one answer and its sources. The order is fixed and the page long, so I gave it a skip control and kept each step readable at phone size. Buyers arrive with a question, not a product tour.",
          "Five named agents instead of one assistant. Camilia, Idrisi, Jupiter, Caesar and Da Vinci each get a verb and a line. Five names is a lot for a first-time visitor, so the roster appears only after the page has shown one of them working. Folding them into \"AI\" would have misrepresented what the customer buys.",
          "A demo library, not one reel. Each of the eleven recordings has its own page with the question it answers; the player loads only when pressed. That is eleven pages of copy and a thumbnail each, but a public-safety buyer never sits through the water demo.",
        ].join("\n"),
      },
      {
        heading: "What shipped",
        body: "The site is live at gura-global.ai: a home page that walks the journey, a platform page, the five agents, eleven recorded demos each on its own page, and a contact page with a demo request. It runs light and dark, and the demo pages default to light so the thumbnails read. It is a React app I built and split by route, so the landing page never carries the demo player.",
      },
      {
        heading: "Outcome",
        body: "No traffic or demo-play numbers were tracked for this build, so I cannot tell you how many people watch a demo or ask for one, and I will not invent a number. What I can say is that the whole product argument now sits on one page, all eleven demos are watchable from it, and I can change any part of it myself, with no page builder or CMS in between.",
      },
    ],
  },
  "viganium-loyalty-wallet": {
    caseStudy: true,
    caseStudyOrder: 2,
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
    caseStudyOrder: 3,
    title: "Portfolio platform with a CMS",
    caseStudyTitle: "Portfolio platform with a CMS",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.",
    hideRole: false,
    role: "Design and build",
    caseStudyDuration: "About a week",
    caseStudyShipped: "Portfolio site with a CMS",
    caseStudyTeam: "Solo",
    caseStudySections: [
      {
        heading: "Problem",
        body: "She designs locations for film and television. Her work was spread across folders and drives, and she wanted one place online where a producer or a director could see it. She also wanted to keep that place current herself, without waiting on me every time she finished a project. Images had to open fast, and each project had to carry its credits.",
      },
      {
        heading: "Constraints",
        body: "One week, one person: me. She does not write code, so everything I built had to run from a browser she already knows. Her projects are photographs of sets, big files that turn a page slow if they go up as they come off the camera. Credits are part of the work in this field, so the system had to hold them from the first project, not after a redesign.",
      },
      {
        heading: "Decisions and trade-offs",
        body: [
          "- A CMS instead of a static build. A static site would have shipped faster and cost less to host, but every new project would come back to me. I took on a database, an upload flow and a sign-in, because she should be able to publish without me.",
          "- A compression script instead of exporting by hand. I could have asked her to export smaller files herself. I wrote a Python tool that reduces each image on upload, with no loss she can see. It cost me time inside a one-week build and one more thing to keep working, but the site stays fast and she never thinks about file size.",
          "- Credits stored with the project, not typed into the page. Typed credits would have meant a code change for every new project, so I put a credits field in the upload form. The form got longer; the record of who built a set now travels with the set.",
        ].join("\n"),
      },
      {
        heading: "What shipped",
        body: "A projects index, one page per project, and a contact route that goes straight to her. She signs in, uploads her images, writes the project, adds the credits and publishes. Images are compressed on the way in. Built with Next.js, React, TypeScript and Supabase, and I did all of it myself in about a week.",
      },
      {
        heading: "Outcome",
        body: "The work has one address now, and she owns it: new projects go up from her own account, credits included, without a developer. There is no traffic figure to report, because none was tracked, so I am not inventing one. What I can stand behind is the speed of the page and the fact that she can run it without me.",
      },
    ],
  },
  "interactive-wedding-invitation": {
    // Out of the homepage case studies; stays published in the work grid with its story.
    caseStudy: false,
    caseStudyOrder: 0,
    title: "Interactive wedding invitation",
    caseStudyTitle: "Interactive wedding invitation",
    caseStudyKicker: "Product design · 2026",
    caseStudySummary:
      "A one-hand, one-page invitation that opens from a sealed envelope, with venue map and directions. Live.",
    hideRole: false,
    role: "Design and build",
    caseStudyDuration: "About a week each",
    caseStudyShipped: "Nine invitations",
    caseStudyTeam: "Solo",
    caseStudySections: [
      {
        heading: "Problem",
        body: "An invitation has one job and a short window to do it: tell a guest when, where and how to get there, and sound like the couple rather than a template. A printed card cannot be corrected, and a group message gets buried. The couples wanted a link they could send out, and a guest who opens it on a phone should have everything in front of them without hunting.",
      },
      {
        heading: "Constraints",
        body: "Nine invitations, nine couples, about a week each, all built by me alone. Each went to more than 400 guests, most of them opening it on a phone. No app, no login, no instructions. And every couple wanted it to look like their wedding, not like the last one I made.",
      },
      {
        heading: "Decisions and trade-offs",
        body: [
          "- One page instead of a site. I could have built pages for the venue, the schedule and the details. I kept one page and one scroll, which cost me the room to say much and made every line fight for its place. A guest with the link for eight seconds should not have to navigate.",
          "- Designed for a thumb, not a desktop shrunk down. One column, large targets, nothing that needs a second hand or a zoom. That ruled out the wide editorial layout that would look better in my portfolio. The guest is standing at a venue holding a phone, not at a laptop.",
          "- An envelope to open before the invitation. It is a tap before anything appears, which adds a step to the one thing they came for. I kept it because the envelope is the moment a link becomes an event, and the only place in the page where a small delay is the point.",
        ].join("\n"),
      },
      {
        heading: "What shipped",
        body: "One page that opens from a sealed envelope: the couple's names, a countdown to the date, the venue on a map with directions, and the details a guest needs to arrive. Built with Next.js, React and TypeScript. Nine of these exist, each drawn for its own couple, each delivered in about a week.",
      },
      {
        heading: "Outcome",
        body: "Nine invitations, each sent to more than 400 guests. That is the one number I can give you: I did not track opens or RSVPs, and I will not invent a rate. What I can stand behind is the format, one link that a guest opens and reads in one hand, with the map and the countdown already there.",
      },
    ],
    fullDescription:
      "This project reimagines the traditional wedding invitation as an immersive digital experience.\n\nThe experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.",
  },
};

/** Projects the SQL creates if they do not exist yet (images are uploaded in the dashboard). */
export const pendingNewProjects = [
  {
    slug: "gura",
    title: "Gura",
    year: "2026",
    live: "https://gura-global.ai",
    // Same status as the other published projects, so the case study is live after the SQL.
    status: "published",
    featured: false,
    firstInWorkGrid: true,
    categories: [
      { name: "Product Design", slug: "product-design" },
      { name: "UI/UX", slug: "ui-ux" },
    ],
    techStack: [
      { name: "React", slug: "react" },
      { name: "Route-level code splitting", slug: "route-level-code-splitting" },
      { name: "Supabase", slug: "supabase" },
    ],
  },
];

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
