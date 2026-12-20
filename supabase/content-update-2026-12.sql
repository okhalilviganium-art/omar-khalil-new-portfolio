-- Portfolio update, December 2026
-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.
-- 1. Adds the case-study fields to projects and allows a text card in galleries (migration 013).
-- 2. Sets the homepage text, the numbers, the six capability cards, the three
--    case studies and the Viganium gallery.
-- Everything here stays editable from /dashboard afterwards.
-- Lines containing [OMAR] are questions for Omar, kept as hidden HTML comments.

begin;

-- 1. Schema
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study          BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_order    INT     NOT NULL DEFAULT 0;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_title    TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_kicker   TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_summary  TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_sections JSONB   NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS hide_role           BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_duration TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_shipped  TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_team     TEXT NOT NULL DEFAULT '';

DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = 'project_gallery'::regclass AND contype = 'c'
      AND pg_get_constraintdef(oid) ILIKE '%media_type%'
  LOOP
    EXECUTE format('ALTER TABLE project_gallery DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;
ALTER TABLE project_gallery
  ADD CONSTRAINT project_gallery_media_type_check CHECK (media_type IN ('image', 'video', 'card'));

-- 2a. Homepage text (hero, about, case-studies heading, contact)
insert into site_settings (key, value, updated_at) values
  ('topbar_logo', 'OK', now()),
  ('home_pre', 'SENIOR PRODUCT DESIGNER · CAIRO', now()),
  ('home_name', 'Omar Khalil', now()),
  ('home_role', 'I design digital products end to end: the flows, the interface, the design system behind it, and the front end that ships it.', now()),
  ('home_subtitle', 'Eleven years of product, brand and motion work for companies in Egypt and the Gulf. I work in Figma, in design systems that hold up as a product grows, and in Next.js, where I build the interface myself, so what I design is what goes live. Motion and 3D are how I make a product explain itself.', now()),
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
  ('about_description', 'I am a product designer who also ships. Eleven years of taking products from a first sketch to a live release: research and flows, interface design, the design system, the motion that explains an interaction, and the front end. I have done that inside a GIS company, inside a loyalty platform, and directly for clients across Egypt and the Gulf, usually as the only designer on the project. I am based in Cairo.', now()),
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
  ('contact_subtitle', 'I''m open to product design roles and to freelance work from Cairo. Send me the brief, the role or just a question.', now()),
  ('contact_email', 'oumar.salah@icloud.com', now())
on conflict (key) do update set value = excluded.value, updated_at = now();

-- 2b. Numbers: three cards; the self-rated percentage bars are removed
delete from statistics where stat_type in ('card', 'bar');
insert into statistics (stat_type, name, number_val, sort_order) values
  ('card', 'years designing products', 11, 0),
  ('card', 'clients', 46, 1),
  ('card', 'products shipped and live', 6, 2);

-- 2c. Capabilities: new titles and bodies for the six cards, in their current order (icons unchanged)
with ordered as (
  select id, row_number() over (order by sort_order, created_at) as rn from services
)
update services s set name = v.name, description = v.body
from ordered o
join (values
  (1, 'Product Design', 'Flows, wireframes, interface design and interactive prototypes for web and mobile products. I take a feature from the problem to a tested, buildable design.'),
  (2, 'Design Systems', 'Component libraries, tokens and documentation that keep a product consistent as more people design and build on it. Built in Figma and handed over with the specs an engineer needs.'),
  (3, 'Front-end Build', 'I build the interface I design in Next.js and React, including responsive layouts, animation and handoff. Nothing is lost between the file and the live product.'),
  (4, 'Motion & Interaction', 'Micro-interactions, animated prototypes and product films that show how a feature works. Motion used to explain, not to decorate.'),
  (5, 'Brand Identity', 'Logo, type, colour and the guidelines that hold a brand together across product, campaign and social.'),
  (6, '3D, CGI & AI Content', 'Product renders, campaign visuals and AI-assisted content for launches, built from the same product model and brand assets as the interface.')
) as v(rn, name, body) on v.rn = o.rn
where s.id = o.id;

-- 2d. The three case studies (edit later in Dashboard > Portfolio > project > Case Study tab)
update projects set
  case_study = true,
  case_study_order = 1,
  case_study_title = 'Viganium Loyalty Wallet',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A loyalty wallet for a Saudi group of companies, designed and built alone in a few days. Working Apple and Google Wallet passes, not a mockup.',
  case_study_sections = '[{"heading":"Problem","body":"The client''s businesses and partner venues each had their own customers and no shared reason to come back. A points card or an app would have asked the customer to download, register and remember something before the first visit. The wallet had to put a balance in a customer''s hand at the counter, in the format their phone already opens."},{"heading":"Constraints","body":"The Apple Wallet and Google Wallet pass formats fix the layout, the fields, the image sizes and the ways a pass can update. There was no app, no login and no onboarding screen to explain the scheme. The points economy was set by the client''s business, not by the design. One designer had a few days to design and build the pass."},{"heading":"Decisions and trade-offs","body":"1. Design inside the pass format instead of mocking an app screen. A pass ships; an app screen would not. The cost: no custom navigation, so the balance and the brand had to carry a single fixed layout.\n2. Put the points balance where it is read first, with the brand and the venue behind it. The cost: less room for campaign artwork.\n3. Use one visual language across the Apple and Google passes, built to each platform''s own layout rules. The cost: the two passes stay near-identical rather than optimised per platform.\n4. Leave settlement between the businesses to the client''s operations. The cost: the design shows the balance and the redemption, not the money behind them."},{"heading":"What shipped","body":"- An Apple Wallet pass and a Google Wallet pass for the loyalty wallet.\n- The points balance, the earn and redeem wording, and the brand treatment inside the pass.\n- The pass artwork at the sizes each platform accepts.\n- The pass built and delivered as a real wallet pass, not a mockup."},{"heading":"Outcome","body":"A real Apple Wallet pass and a real Google Wallet pass, designed and built in a few days.\n<!-- [OMAR] question: Viganium rollout: how many businesses and partner venues accept the pass, and is it live? -->"}]'::jsonb,
  case_study_duration = 'A few days',
  case_study_shipped = 'Apple Wallet and Google Wallet passes',
  case_study_team = 'Solo',
  role = 'Product design and build',
  hide_role = false
where slug = 'viganium-loyalty-wallet';

update projects set
  case_study = true,
  case_study_order = 2,
  case_study_title = 'Portfolio platform with a CMS',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.',
  case_study_sections = '[{"heading":"Problem","body":"<!-- [OMAR] question: Portfolio platform: what goes under \"Problem\"? -->"},{"heading":"Constraints","body":"<!-- [OMAR] question: Portfolio platform: what goes under \"Constraints\"? -->"},{"heading":"Decisions and trade-offs","body":"<!-- [OMAR] question: Portfolio platform: what goes under \"Decisions and trade-offs\"? -->"},{"heading":"What shipped","body":"<!-- [OMAR] question: Portfolio platform: what goes under \"What shipped\"? -->"},{"heading":"Outcome","body":"<!-- [OMAR] question: Portfolio platform: what goes under \"Outcome\"? -->"}]'::jsonb,
  case_study_duration = '<!-- [OMAR] question: Portfolio platform: how long did it take? -->',
  case_study_shipped = '<!-- [OMAR] question: Portfolio platform: what shipped, in a few words? -->',
  case_study_team = '<!-- [OMAR] question: Portfolio platform: who else worked on it? -->',
  role = '<!-- [OMAR] question: Portfolio platform: your role? -->',
  hide_role = false
where slug = 'premium-portfolio-platform';

update projects set
  case_study = true,
  case_study_order = 3,
  case_study_title = 'Interactive wedding invitation',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A one-hand, one-page invitation that opens from a sealed envelope, with venue map and directions. Live.',
  case_study_sections = '[{"heading":"Problem","body":"<!-- [OMAR] question: Wedding invitation: what goes under \"Problem\"? -->"},{"heading":"Constraints","body":"<!-- [OMAR] question: Wedding invitation: what goes under \"Constraints\"? -->"},{"heading":"Decisions and trade-offs","body":"<!-- [OMAR] question: Wedding invitation: what goes under \"Decisions and trade-offs\"? -->"},{"heading":"What shipped","body":"<!-- [OMAR] question: Wedding invitation: what goes under \"What shipped\"? -->"},{"heading":"Outcome","body":"<!-- [OMAR] question: Wedding invitation: what goes under \"Outcome\"? -->"}]'::jsonb,
  case_study_duration = '<!-- [OMAR] question: Wedding invitation: how long did it take? -->',
  case_study_shipped = '<!-- [OMAR] question: Wedding invitation: what shipped, in a few words? -->',
  case_study_team = '<!-- [OMAR] question: Wedding invitation: who else worked on it? -->',
  role = '<!-- [OMAR] question: Wedding invitation: your role? -->',
  hide_role = false,
  full_description = 'This project reimagines the traditional wedding invitation as an immersive digital experience.

The experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.',
  description = 'This project reimagines the traditional wedding invitation as an immersive digital experience.

The experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.'
where slug = 'interactive-wedding-invitation';

-- 2e. Viganium gallery: remove the two phone photos of the real pass (raw ISO expiry,
--     a name and a card number) and put a sample pass card first.
delete from project_gallery
where project_id = (select id from projects where slug = 'viganium-loyalty-wallet')
  and url like '%WhatsApp_Image_2026-07-19_at_3.15.%';

insert into project_gallery (project_id, media_type, media_id, url, caption, sort_order)
select id, 'card', '', 'Sample pass
1,250 points
Expires 19 Jul 2029', 'Pass preview, sample data', -1
from projects where slug = 'viganium-loyalty-wallet'
  and not exists (
    select 1 from project_gallery g
    where g.project_id = projects.id and g.media_type = 'card'
  );

commit;
