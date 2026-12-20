-- Portfolio content update, December 2026
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- It changes the homepage text, the three numbers, and the Viganium role field.
-- Everything here can also be edited later from /dashboard as usual.

begin;

-- 1. Homepage text (hero, about, proof line, contact)
insert into site_settings (key, value, updated_at) values
  ('topbar_logo', 'OK', now()),
  ('home_pre', 'Product & Motion Designer — Cairo', now()),
  ('home_name', 'Omar Khalil', now()),
  ('home_role', 'I craft <span>visuals</span> that live at the intersection of <span>design</span>, <span>motion</span> and <span>code</span>.', now()),
  ('home_subtitle', 'I design digital products, campaigns and motion for brands across Egypt and the Gulf, and I build the front end myself.', now()),
  ('home_status', '', now()),
  ('home_availability', 'Open to product design roles in Dublin, and to freelance work now.', now()),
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
  ('contact_label', 'Contact', now()),
  ('contact_title', 'Let''s talk', now()),
  ('contact_subtitle', 'I''m open to product design roles in Dublin, and to freelance work from Cairo. Send me the brief, the role or just a question.', now()),
  ('contact_email', 'oumar.salah@icloud.com', now())
on conflict (key) do update set value = excluded.value, updated_at = now();

-- 2. Numbers: three cards, and the self-rated percentage bars removed
delete from statistics where stat_type in ('card', 'bar');
insert into statistics (stat_type, name, number_val, sort_order) values
  ('card', 'Years designing', 11, 0),
  ('card', 'Clients', 46, 1),
  ('card', 'Live products', 6, 2);

-- 3. Viganium case study: no confirmed job title, so the Role field is cleared
update projects set role = '' where slug = 'viganium-loyalty-wallet';

commit;
