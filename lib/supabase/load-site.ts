import { getSettings } from "./site-settings";
import { getProjectsFull } from "./portfolio";
import { getServices } from "./services";
import { getStatCards, getSkillBars } from "./statistics";
import { getSocials } from "./social-links";
import { getMediaByIdsAction } from "@/lib/actions/media";
import type { Project, SiteData } from "@/types";
import {
  pendingContentEnabled,
  pendingSettings,
  pendingStatCards,
  pendingServices,
} from "@/lib/pending-content";

const HOME_KEYS = [
  "topbar_logo", "topbar_status",
  "home_pre", "home_name", "home_role", "home_subtitle", "home_status",
  "home_availability", "home_meta",
  "hero_image", "hero_bg", "resume_url",
  "hero_image_media_id", "hero_bg_media_id", "resume_url_media_id",
  "hero_cta1_text", "hero_cta1_url", "hero_cta1_style",
  "hero_cta2_text", "hero_cta2_url", "hero_cta2_style",
  "hero_social_linkedin", "hero_social_behance", "hero_social_github",
  "hero_social_instagram", "hero_social_x",
];

const ABOUT_KEYS = [
  "about_image", "about_image_media_id", "about_experience", "about_label",
  "about_title", "about_description", "about_skills", "about_tools",
];

const STATS_KEYS = ["stats_label", "stats_title", "stats_note"];
const SERVICES_KEYS = ["services_label", "services_title"];
const CASES_KEYS = ["cases_label", "cases_title", "cases_note"];

const CONTACT_KEYS = [
  "contact_label",
  "contact_title",
  "contact_subtitle",
  "contact_email",
];

export async function loadSiteData(): Promise<SiteData> {
  console.log("========== loadSiteData START ==========");

  const allKeys = [
    ...HOME_KEYS,
    ...ABOUT_KEYS,
    ...STATS_KEYS,
    ...SERVICES_KEYS,
    ...CASES_KEYS,
    ...CONTACT_KEYS,
  ];

  let settings: Record<string, string> = {};

  try {
    console.log("Loading settings...");
    settings = await getSettings(allKeys);
  } catch (e) {
    console.error("getSettings ERROR:", e);
  }

  if (pendingContentEnabled()) {
    settings = { ...settings, ...pendingSettings };
  }

  const mediaIds = [
    settings.hero_image_media_id,
    settings.hero_bg_media_id,
    settings.resume_url_media_id,
    settings.about_image_media_id,
  ].filter((id): id is string => Boolean(id));

  console.log("Media IDs:", mediaIds);

  let mediaMap: Record<string, string> = {};

  if (mediaIds.length > 0) {
    try {
      mediaMap = await getMediaByIdsAction(mediaIds);
      console.log("Media loaded:", mediaMap);
    } catch (e) {
      console.error("Media ERROR:", e);
    }
  }

  const resolve = (
    url: string,
    mediaId?: string,
    fallback?: string
  ): string => {
    if (mediaId && mediaMap[mediaId]) return mediaMap[mediaId];
    if (url) return url;
    return fallback || "";
  };

  let allProjects: Project[] = [];
  try {
    allProjects = (await getProjectsFull()).filter((p) => p.published);
  } catch (e) {
    console.error("Projects ERROR:", e);
  }

  // Featured grid: case studies get their own section, so they are left out
  // here. Featured projects come first; the rest of the 6 slots are filled
  // with the next published projects so the grid never ends on a lone card.
  const byOrder = (a: Project, b: Project) => a.orderIndex - b.orderIndex;
  const pool = allProjects.filter((p) => !p.caseStudy);
  const projects = [
    ...pool.filter((p) => p.featured).sort(byOrder),
    ...pool.filter((p) => !p.featured).sort(byOrder),
  ].slice(0, 6);

  // Case studies: projects marked "Show as case study" in the dashboard.
  const caseStudyCards = allProjects
    .filter((p) => p.caseStudy)
    .sort((a, b) => a.caseStudyOrder - b.caseStudyOrder || byOrder(a, b))
    .map((p) => ({
      slug: p.slug,
      title: p.caseStudyTitle || p.title,
      kicker: p.caseStudyKicker,
      line: p.caseStudySummary || p.shortDescription,
      img: p.img,
    }));

  let serviceCards: SiteData["services"]["cards"] = [];
  let statCards: SiteData["stats"]["cards"] = [];
  let skillBars: SiteData["stats"]["bars"] = [];
  let socials: SiteData["contact"]["socials"] = [];

  try {
    serviceCards = await getServices();
    if (pendingContentEnabled()) {
      serviceCards = serviceCards.map((c, i) =>
        pendingServices[i] ? { ...c, name: pendingServices[i].name, desc: pendingServices[i].desc } : c
      );
    }
  } catch (e) {
    console.error("Services ERROR:", e);
  }

  try {
    statCards = await getStatCards();
    skillBars = await getSkillBars();
    if (pendingContentEnabled()) {
      statCards = pendingStatCards;
      skillBars = [];
    }
  } catch (e) {
    console.error("Statistics ERROR:", e);
  }

  console.log("Statistics statCards:", statCards.length, statCards);
  console.log("Statistics skillBars:", skillBars.length, skillBars);

  try {
    socials = await getSocials();
  } catch (e) {
    console.error("Socials ERROR:", e);
  }

  console.log("========== loadSiteData END ==========");

  return {
    topbar: {
      logo: settings.topbar_logo || "",
      status: settings.topbar_status || "",
    },
    home: {
      pre: settings.home_pre || "",
      name: settings.home_name || "",
      role: settings.home_role || "",
      subtitle: settings.home_subtitle || "",
      status: settings.home_status || "",
      availability: settings.home_availability || "",
      meta: settings.home_meta
        ? settings.home_meta.split("|").map((m) => m.trim()).filter(Boolean)
        : [],
      portrait: resolve(settings.hero_image, settings.hero_image_media_id, ""),
      bg: resolve(settings.hero_bg, settings.hero_bg_media_id, ""),
      resumeUrl: resolve(settings.resume_url, settings.resume_url_media_id, ""),
      cta1: {
        text: settings.hero_cta1_text || "",
        url: settings.hero_cta1_url || "",
        style: (settings.hero_cta1_style as "primary" | "outline") || "primary",
      },
      cta2: {
        text: settings.hero_cta2_text || "",
        url: settings.hero_cta2_url || "",
        style: (settings.hero_cta2_style as "primary" | "outline") || "outline",
      },
      socials: {
        linkedin: settings.hero_social_linkedin || "",
        behance: settings.hero_social_behance || "",
        github: settings.hero_social_github || "",
        instagram: settings.hero_social_instagram || "",
        x: settings.hero_social_x || "",
      },
    },
    about: {
      image: resolve(settings.about_image, settings.about_image_media_id, ""),
      experience: settings.about_experience || "",
      label: settings.about_label || "",
      title: settings.about_title || "",
      description: settings.about_description || "",
      skills: settings.about_skills
        ? settings.about_skills.split(",")
        : [],
      tools: settings.about_tools
        ? settings.about_tools.split(",")
        : [],
    },
    projects: projects,
    caseStudies: {
      label: settings.cases_label || "",
      title: settings.cases_title || "",
      note: settings.cases_note || "",
      cards: caseStudyCards,
    },
    stats: {
      label: settings.stats_label || "",
      title: settings.stats_title || "",
      note: settings.stats_note || "",
      cards: statCards,
      bars: skillBars,
    },
    services: {
      label: settings.services_label || "",
      title: settings.services_title || "",
      cards: serviceCards,
    },
    contact: {
      label: settings.contact_label || "",
      title: settings.contact_title || "",
      subtitle: settings.contact_subtitle || "",
      email: settings.contact_email || "",
      // Set in Dashboard > Hero > LinkedIn; the contact link stays hidden while empty.
      linkedin: settings.hero_social_linkedin || "",
      socials,
    },
  };
}