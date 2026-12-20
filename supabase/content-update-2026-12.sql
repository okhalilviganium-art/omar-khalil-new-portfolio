-- Portfolio update, December 2026
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- 1. Adds the case-study fields to projects (same as migration 013).
-- 2. Sets the new homepage text, the three numbers, and the three case studies.
-- After this, everything here is editable from /dashboard.

begin;

-- 1. Case-study fields on projects
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study          BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_order    INT     NOT NULL DEFAULT 0;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_title    TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_kicker   TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_summary  TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_sections JSONB   NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS hide_role           BOOLEAN NOT NULL DEFAULT false;

-- 2a. Homepage text (hero, about, case-studies heading, contact)
insert into site_settings (key, value, updated_at) values
  ('topbar_logo', 'OK', now()),
  ('home_pre', 'Product & Motion Designer — Cairo', now()),
  ('home_name', 'Omar Khalil', now()),
  ('home_role', 'I craft <span>visuals</span> that live at the intersection of <span>design</span>, <span>motion</span> and <span>code</span>.', now()),
  ('home_subtitle', 'I design digital products, campaigns and motion for brands across Egypt and the Gulf, and I build the front end myself.', now()),
  ('home_status', '', now()),
  ('home_availability', '', now()),
  ('home_meta', 'Cairo, Egypt|Arabic & English|Next.js · React · TypeScript', now()),
  ('hero_cta1_text', 'See the work', now()),
  ('hero_cta1_url', '/work', now()),
  ('hero_cta1_style', 'primary', now()),
  ('hero_cta2_text', 'Email me', now()),
  ('hero_cta2_url', 'mailto:oumar.salah@icloud.com', now()),
  ('hero_cta2_style', 'outline', now()),
  ('about_experience', '+11', now()),
  ('about_label', 'About', now()),
  ('about_title', 'Design and build,<br><span class="accent">one pair of hands.</span>', now()),
  ('about_description', 'I''m Omar, a product and multimedia designer. I work across product design, brand, motion and 3D, and I ship the front end myself: the live projects below run on Next.js, React and TypeScript with a Supabase CMS, not on a developer I handed them to.
That combination is the point. I can take a product from the first screen through the campaign that launches it, and answer for the build as well as the design. I work in Arabic and English.', now()),
  ('about_skills', 'Product Design,UI/UX,Design Systems,Brand Identity,Motion Graphics,3D / CGI,AI Creative,Front-end', now()),
  ('about_tools', 'Photoshop,Illustrator,After Effects,Premiere Pro,Blender,Figma,Next.js,Supabase', now()),
  ('stats_label', '', now()),
  ('stats_title', '', now()),
  ('stats_note', '', now()),
  ('cases_label', 'Case studies', now()),
  ('cases_title', 'Three projects, in depth', now()),
  ('cases_note', 'Each case study opens with the problem, the constraints, the decisions and what shipped.', now()),
  ('contact_label', 'Contact', now()),
  ('contact_title', 'Let''s talk', now()),
  ('contact_subtitle', 'I''m open to product design roles in Dublin, and to freelance work from Cairo. Send me the brief, the role or just a question.', now()),
  ('contact_email', 'oumar.salah@icloud.com', now())
on conflict (key) do update set value = excluded.value, updated_at = now();

-- 2b. Numbers: three cards; the self-rated percentage bars are removed
delete from statistics where stat_type in ('card', 'bar');
insert into statistics (stat_type, name, number_val, sort_order) values
  ('card', 'Years designing', 11, 0),
  ('card', 'Clients', 46, 1),
  ('card', 'Live products', 6, 2);

-- 2c. The three case studies (edit or add more later in Dashboard > Portfolio > Case Study tab)
update projects set
  case_study = true,
  case_study_order = 1,
  case_study_title = 'Viganium Loyalty Wallet',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A loyalty wallet for a Saudi group of companies, designed and built alone in a few days. Working Apple and Google Wallet passes, not a mockup. Live.',
  hide_role = true
where slug = 'viganium-loyalty-wallet';

update projects set
  case_study = true,
  case_study_order = 2,
  case_study_title = 'Portfolio platform with a CMS',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.',
  hide_role = false
where slug = 'premium-portfolio-platform';

update projects set
  case_study = true,
  case_study_order = 3,
  case_study_title = 'Interactive wedding invitation',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A one-hand, one-page invitation that opens from a sealed envelope, with countdown, venue map and directions. Live.',
  hide_role = false
where slug = 'interactive-wedding-invitation';

commit;
