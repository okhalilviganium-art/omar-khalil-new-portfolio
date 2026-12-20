import { createAdminClient } from "./admin";
import { getMediaByIds } from "./media";
import { withPendingCaseStudies } from "@/lib/pending-content";
import type {
  DbProject,
  DbCategory,
  DbTechTag,
  DbProjectGalleryItem,
  DbProjectLink,
  DbMediaFile,
} from "@/types/supabase";
import type {
  Project,
  ProjectCategory,
  ProjectTechTag,
  ProjectGalleryItem,
  ProjectLink,
} from "@/types";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function mapCategory(c: DbCategory): ProjectCategory {
  return { id: c.id, name: c.name, slug: c.slug };
}

function mapTechTag(t: DbTechTag): ProjectTechTag {
  return { id: t.id, name: t.name, slug: t.slug };
}

function mapGalleryItem(g: DbProjectGalleryItem): ProjectGalleryItem {
  return {
    id: g.id,
    projectId: g.project_id,
    mediaType: g.media_type,
    mediaId: g.media_id,
    url: g.url,
    caption: g.caption,
    thumbnailUrl: g.thumbnail_url || "",
    orderIndex: g.sort_order,
  };
}

function mapLink(l: DbProjectLink): ProjectLink {
  return {
    id: l.id,
    projectId: l.project_id,
    title: l.title,
    url: l.url,
    orderIndex: l.sort_order,
  };
}

function dbToProject(
  row: DbProject,
  categories: ProjectCategory[] = [],
  techStack: ProjectTechTag[] = [],
  gallery: ProjectGalleryItem[] = [],
  links: ProjectLink[] = []
): Project {
  const status = row.status || "published";
  return {
    id: row.id,
    title: row.title,
    slug: row.slug || "",
    img: row.img || "",
    tags: row.tags || "",
    desc: row.description || "",
    shortDescription: row.short_description || "",
    fullDescription: row.full_description || row.description || "",
    role: row.role || "",
    year: row.year || "",
    stack: row.stack || "",
    live: row.live || "",
    overlayTag: row.overlay_tag || "",
    overlayName: row.overlay_name || "",
    category: row.category || "",
    categories,
    featured: row.featured || false,
    published: status !== "draft",
    status,
    client: row.client || "",
    thumbnailMediaId: row.thumbnail_media_id || "",
    coverImageMediaId: row.cover_image_media_id || "",
    gallery,
    links,
    techStack,
    orderIndex: row.sort_order || 0,
    createdAt: row.created_at || "",
    updatedAt: row.updated_at || null,
    caseStudy: row.case_study === true,
    caseStudyOrder: row.case_study_order ?? 0,
    caseStudyTitle: row.case_study_title || "",
    caseStudyKicker: row.case_study_kicker || "",
    caseStudySummary: row.case_study_summary || "",
    caseStudySections: parseSections(row.case_study_sections),
    hideRole: row.hide_role === true,
    caseStudyDuration: row.case_study_duration || "",
    caseStudyShipped: row.case_study_shipped || "",
    caseStudyTeam: row.case_study_team || "",
  };
}

function parseSections(raw: unknown): { heading: string; body: string }[] {
  let v = raw;
  if (typeof v === "string") {
    try { v = JSON.parse(v); } catch { return []; }
  }
  if (!Array.isArray(v)) return [];
  return v
    .map((x) => ({
      heading: String((x as { heading?: unknown })?.heading ?? "").trim(),
      body: String((x as { body?: unknown })?.body ?? ""),
    }))
    .filter((x) => x.heading || x.body.trim());
}

export async function getProjectsFull(): Promise<Project[]> {
  const s = createAdminClient();
  const { data: rows, error } = await s
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  if (!rows || rows.length === 0) return [];

  const ids = rows.map((r) => r.id);

  const [catRows, tagRows, galRows, linkRows] = await Promise.all([
    s.from("project_categories").select("project_id, category_id, portfolio_categories(id, name, slug)").in("project_id", ids),
    s.from("project_tech_tags").select("project_id, tag_id, portfolio_tech_tags(id, name, slug)").in("project_id", ids),
    s.from("project_gallery").select("*").in("project_id", ids).order("sort_order", { ascending: true }),
    s.from("project_links").select("*").in("project_id", ids).order("sort_order", { ascending: true }),
  ]);

  const catMap = new Map<string, ProjectCategory[]>();
  const tagMap = new Map<string, ProjectTechTag[]>();
  const galMap = new Map<string, ProjectGalleryItem[]>();
  const linkMap = new Map<string, ProjectLink[]>();

  if (catRows.data) {
    for (const row of catRows.data as Record<string, unknown>[]) {
      const pid = row.project_id as string;
      const cat = row.portfolio_categories as { id: string; name: string; slug: string } | null;
      if (cat) {
        if (!catMap.has(pid)) catMap.set(pid, []);
        catMap.get(pid)!.push(mapCategory(cat as unknown as DbCategory));
      }
    }
  }

  if (tagRows.data) {
    for (const row of tagRows.data as Record<string, unknown>[]) {
      const pid = row.project_id as string;
      const tag = row.portfolio_tech_tags as { id: string; name: string; slug: string } | null;
      if (tag) {
        if (!tagMap.has(pid)) tagMap.set(pid, []);
        tagMap.get(pid)!.push(mapTechTag(tag as unknown as DbTechTag));
      }
    }
  }

  if (linkRows.data) {
    for (const l of linkRows.data as DbProjectLink[]) {
      if (!linkMap.has(l.project_id)) linkMap.set(l.project_id, []);
      linkMap.get(l.project_id)!.push(mapLink(l));
    }
  }

  const thumbnailMediaIds = rows
    .map((r) => r.thumbnail_media_id || "")
    .filter((id): id is string => Boolean(id));

  const coverMediaIds = rows
    .map((r) => r.cover_image_media_id || "")
    .filter((id): id is string => Boolean(id));

  const galleryMediaIds: string[] = [];
  if (galRows.data) {
    for (const g of galRows.data as DbProjectGalleryItem[]) {
      if (g.media_id && !g.url) {
        galleryMediaIds.push(g.media_id);
      }
    }
  }

  const allMediaIds = [...new Set([...thumbnailMediaIds, ...coverMediaIds, ...galleryMediaIds])];

  let mediaMap = new Map<string, DbMediaFile>();
  if (allMediaIds.length > 0) {
    try {
      mediaMap = await getMediaByIds(allMediaIds);
    } catch {
      // media lookup failed — fall back to img field
    }
  }

  if (galRows.data) {
    for (const g of galRows.data as DbProjectGalleryItem[]) {
      if (!galMap.has(g.project_id)) galMap.set(g.project_id, []);
      const item = mapGalleryItem(g);
      if (!item.url && g.media_id) {
        const media = mediaMap.get(g.media_id);
        if (media?.public_url) {
          item.url = media.public_url;
        }
      }
      galMap.get(g.project_id)!.push(item);
    }
  }

  const projects = rows.map((row) => {
    const project = dbToProject(
      row as DbProject,
      catMap.get(row.id) || [],
      tagMap.get(row.id) || [],
      galMap.get(row.id) || [],
      linkMap.get(row.id) || []
    );

    if (!project.img) {
      const mediaId = (row as DbProject).thumbnail_media_id || "";
      if (mediaId) {
        const media = mediaMap.get(mediaId);
        if (media?.public_url) {
          project.img = media.public_url;
        }
      }
    }

    if (!project.img) {
      const mediaId = (row as DbProject).cover_image_media_id || "";
      if (mediaId) {
        const media = mediaMap.get(mediaId);
        if (media?.public_url) {
          project.img = media.public_url;
        }
      }
    }

    return project;
  });

  return withPendingCaseStudies(projects);
}

export async function getFeaturedProjects(limit = 6): Promise<Project[]> {
  const all = await getProjectsFull();
  return all
    .filter((p) => p.featured && p.published)
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .slice(0, limit);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const s = createAdminClient();
  const { data: row, error } = await s
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single();
  if (error || !row) return null;
  const projects = await getProjectsFull();
  return projects.find((p) => p.id === row.id) || null;
}

export async function getProjectById(id: string): Promise<Project | null> {
  const projects = await getProjectsFull();
  return projects.find((p) => p.id === id) || null;
}

export async function getAllCategories(): Promise<DbCategory[]> {
  const s = createAdminClient();
  const { data, error } = await s
    .from("portfolio_categories")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as DbCategory[]) || [];
}

export async function getAllTechTags(): Promise<DbTechTag[]> {
  const s = createAdminClient();
  const { data, error } = await s
    .from("portfolio_tech_tags")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as DbTechTag[]) || [];
}

export async function getDbProjectsRaw(): Promise<DbProject[]> {
  const s = createAdminClient();
  const { data, error } = await s
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as DbProject[]) || [];
}

export async function getDbProjectById(id: string): Promise<DbProject | null> {
  const s = createAdminClient();
  const { data, error } = await s
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();
  if (error || !data) return null;
  return data as DbProject;
}

export async function createDbProject(row: Record<string, unknown>) {
  const s = createAdminClient();
  const { data, error } = await s
    .from("projects")
    .insert(row)
    .select("id")
    .single();
  if (error) return { success: false, error: error.message };
  return { success: true, id: data?.id as string };
}

export async function updateDbProject(id: string, updates: Record<string, unknown>) {
  const s = createAdminClient();
  updates.updated_at = new Date().toISOString();
  const { error } = await s.from("projects").update(updates).eq("id", id);
  if (error) return { success: false, error: error.message };
  return { success: true };
}

export async function setProjectCategories(projectId: string, categoryIds: string[]) {
  const s = createAdminClient();
  const { error: delErr } = await s.from("project_categories").delete().eq("project_id", projectId);
  if (delErr) return { success: false, error: delErr.message };
  if (categoryIds.length > 0) {
    const rows = categoryIds.map((cid) => ({ project_id: projectId, category_id: cid }));
    const { error } = await s.from("project_categories").insert(rows);
    if (error) return { success: false, error: error.message };
  }
  return { success: true };
}

export async function setProjectTechTags(projectId: string, tagIds: string[]) {
  const s = createAdminClient();
  const { error: delErr } = await s.from("project_tech_tags").delete().eq("project_id", projectId);
  if (delErr) return { success: false, error: delErr.message };
  if (tagIds.length > 0) {
    const rows = tagIds.map((tid) => ({ project_id: projectId, tag_id: tid }));
    const { error } = await s.from("project_tech_tags").insert(rows);
    if (error) return { success: false, error: error.message };
  }
  return { success: true };
}

export async function replaceGallery(projectId: string, items: { media_type: string; media_id: string; url: string; caption: string; sort_order: number; thumbnail_url?: string }[]) {
  const s = createAdminClient();

  const { error: delErr } = await s.from("project_gallery").delete().eq("project_id", projectId);
  if (delErr) return { success: false, error: delErr.message };

  if (items.length > 0) {
    const rows = items.map((item) => ({ ...item, project_id: projectId }));
    const { error: insErr } = await s.from("project_gallery").insert(rows);
    if (insErr) {
      return { success: false, error: `Insert failed: ${insErr.message}` };
    }
  }
  return { success: true };
}

export async function replaceLinks(projectId: string, items: { title: string; url: string; sort_order: number }[]) {
  const s = createAdminClient();
  const { error: delErr } = await s.from("project_links").delete().eq("project_id", projectId);
  if (delErr) return { success: false, error: `Delete failed: ${delErr.message}` };
  if (items.length > 0) {
    const rows = items.map((item) => ({ ...item, project_id: projectId }));
    const { data, error: insErr } = await s.from("project_links").insert(rows).select("id");
    if (insErr) return { success: false, error: `Insert failed: ${insErr.message}` };
    if (!data || data.length !== rows.length) return { success: false, error: `Insert incomplete: expected ${rows.length} rows, got ${data?.length ?? 0}` };
  }
  return { success: true };
}

export async function ensureCategory(name: string): Promise<string> {
  const s = createAdminClient();
  const slug = slugify(name);
  const { data: existing } = await s
    .from("portfolio_categories")
    .select("id")
    .eq("slug", slug)
    .single();
  if (existing) return existing.id;
  // sort_order has no default in the live database: put new entries last.
  const { data: last } = await s
    .from("portfolio_categories")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  const sort_order = ((last as { sort_order?: number } | null)?.sort_order ?? 0) + 1;
  const { data } = await s
    .from("portfolio_categories")
    .insert({ name, slug, sort_order })
    .select("id")
    .single();
  return data?.id || "";
}

export async function ensureTechTag(name: string): Promise<string> {
  const s = createAdminClient();
  const slug = slugify(name);
  const { data: existing } = await s
    .from("portfolio_tech_tags")
    .select("id")
    .eq("slug", slug)
    .single();
  if (existing) return existing.id;
  // sort_order has no default in the live database: put new entries last.
  const { data: last } = await s
    .from("portfolio_tech_tags")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  const sort_order = ((last as { sort_order?: number } | null)?.sort_order ?? 0) + 1;
  const { data } = await s
    .from("portfolio_tech_tags")
    .insert({ name, slug, sort_order })
    .select("id")
    .single();
  return data?.id || "";
}

export { slugify };
