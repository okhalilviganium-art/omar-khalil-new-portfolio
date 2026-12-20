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
  ('hero_cta2_url', 'mailto:omar.s.khalil@icloud.com', now()),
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
  ('contact_email', 'omar.s.khalil@icloud.com', now())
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

-- 2d. New projects (created only if they do not exist yet; upload their images in the dashboard)
insert into projects (title, slug, short_description, full_description, description, client, year, role, img, tags, stack, live,
                      overlay_tag, overlay_name, category, status, featured, sort_order, thumbnail_media_id, cover_image_media_id)
select 'Gura', 'gura', '', '', '', '', '2026', '', '', '', '', 'https://gura-global.ai',
       '', 'Gura', '', 'published', false,
       coalesce((select min(sort_order) from projects), 0) - 1, '', ''
where not exists (select 1 from projects where slug = 'gura');

insert into portfolio_categories (name, slug, sort_order)
select v.name, v.slug, coalesce((select max(sort_order) from portfolio_categories), 0) + v.n
from (values
  ('Product Design', 'product-design', 1),
  ('UI/UX', 'ui-ux', 2)
) as v(name, slug, n)
where not exists (select 1 from portfolio_categories x where x.slug = v.slug or lower(x.name) = lower(v.name))
on conflict do nothing;
insert into project_categories (project_id, category_id)
select p.id, c.id from projects p join portfolio_categories c
  on c.slug in ('product-design', 'ui-ux') or lower(c.name) in ('product design', 'ui/ux')
where p.slug = 'gura'
on conflict do nothing;

insert into portfolio_tech_tags (name, slug, sort_order)
select v.name, v.slug, coalesce((select max(sort_order) from portfolio_tech_tags), 0) + v.n
from (values
  ('React', 'react', 1),
  ('Route-level code splitting', 'route-level-code-splitting', 2),
  ('Supabase', 'supabase', 3)
) as v(name, slug, n)
where not exists (select 1 from portfolio_tech_tags x where x.slug = v.slug or lower(x.name) = lower(v.name))
on conflict do nothing;
delete from project_tech_tags where project_id = (select id from projects where slug = 'gura');
insert into project_tech_tags (project_id, tag_id)
select p.id, t.id from projects p join portfolio_tech_tags t
  on t.slug in ('react', 'route-level-code-splitting', 'supabase') or lower(t.name) in ('react', 'route-level code splitting', 'supabase')
where p.slug = 'gura'
on conflict do nothing;

-- 2e. Case studies (edit later in Dashboard > Portfolio > project > Case Study tab)
update projects set
  case_study = true,
  case_study_order = 1,
  case_study_title = 'Gura',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'Penta Global''s spatial AI platform for government and infrastructure, explained in one scroll, with eleven recorded demos. Concept, design and build, alone. Live.',
  case_study_sections = '[{"heading":"Problem","body":"Gura is Penta Global''s spatial AI platform for government and infrastructure, and it does five different jobs, from conversation to operational coordination. Most of the people it is sold to have never bought anything in this category, because the category did not have a name yet. The site had to explain a sovereign, on-premise platform in one scroll, show the product answering a question across their systems, and still give a skeptical evaluator a reason to book a demo."},{"heading":"Constraints","body":"I did the concept, the design and the build alone, with no developer to hand a file to. The buyers are government and utility teams, so every claim had to stay inside what the product does: customer-controlled deployment, data residency, and working with the GIS they already run. The recorded demos run four minutes each and had to work without sound, on a phone, in a meeting."},{"heading":"Decisions and trade-offs","body":"One question, followed to the end. The home page is an eleven-step scroll, from the map and the question through filtering to one answer and its sources. The order is fixed and the page long, so I gave it a skip control and kept each step readable at phone size. Buyers arrive with a question, not a product tour.\nFive named agents instead of one assistant. Camilia, Idrisi, Jupiter, Caesar and Da Vinci each get a verb and a line. Five names is a lot for a first-time visitor, so the roster appears only after the page has shown one of them working. Folding them into \"AI\" would have misrepresented what the customer buys.\nA demo library, not one reel. Each of the eleven recordings has its own page with the question it answers; the player loads only when pressed. That is eleven pages of copy and a thumbnail each, but a public-safety buyer never sits through the water demo."},{"heading":"What shipped","body":"The site is live at gura-global.ai: a home page that walks the journey, a platform page, the five agents, eleven recorded demos each on its own page, and a contact page with a demo request. It runs light and dark, and the demo pages default to light so the thumbnails read. It is a React app I built and split by route, so the landing page never carries the demo player."},{"heading":"Outcome","body":"No traffic or demo-play numbers were tracked for this build, so I cannot tell you how many people watch a demo or ask for one, and I will not invent a number. What I can say is that the whole product argument now sits on one page, all eleven demos are watchable from it, and I can change any part of it myself, with no page builder or CMS in between."}]'::jsonb,
  case_study_duration = 'About a month',
  case_study_shipped = 'Live site at gura-global.ai',
  case_study_team = 'Solo',
  role = 'Concept, design and build',
  hide_role = false
where slug = 'gura';

update projects set
  case_study = true,
  case_study_order = 2,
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
  case_study_order = 3,
  case_study_title = 'Portfolio platform with a CMS',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A custom portfolio for a set designer, with a Supabase CMS so she updates projects, galleries and copy without touching code. Live.',
  case_study_sections = '[{"heading":"Problem","body":"She designs locations for film and television. Her work was spread across folders and drives, and she wanted one place online where a producer or a director could see it. She also wanted to keep that place current herself, without waiting on me every time she finished a project. Images had to open fast, and each project had to carry its credits."},{"heading":"Constraints","body":"One week, one person: me. She does not write code, so everything I built had to run from a browser she already knows. Her projects are photographs of sets, big files that turn a page slow if they go up as they come off the camera. Credits are part of the work in this field, so the system had to hold them from the first project, not after a redesign."},{"heading":"Decisions and trade-offs","body":"- A CMS instead of a static build. A static site would have shipped faster and cost less to host, but every new project would come back to me. I took on a database, an upload flow and a sign-in, because she should be able to publish without me.\n- A compression script instead of exporting by hand. I could have asked her to export smaller files herself. I wrote a Python tool that reduces each image on upload, with no loss she can see. It cost me time inside a one-week build and one more thing to keep working, but the site stays fast and she never thinks about file size.\n- Credits stored with the project, not typed into the page. Typed credits would have meant a code change for every new project, so I put a credits field in the upload form. The form got longer; the record of who built a set now travels with the set."},{"heading":"What shipped","body":"A projects index, one page per project, and a contact route that goes straight to her. She signs in, uploads her images, writes the project, adds the credits and publishes. Images are compressed on the way in. Built with Next.js, React, TypeScript and Supabase, and I did all of it myself in about a week."},{"heading":"Outcome","body":"The work has one address now, and she owns it: new projects go up from her own account, credits included, without a developer. There is no traffic figure to report, because none was tracked, so I am not inventing one. What I can stand behind is the speed of the page and the fact that she can run it without me."}]'::jsonb,
  case_study_duration = 'About a week',
  case_study_shipped = 'Portfolio site with a CMS',
  case_study_team = 'Solo',
  role = 'Design and build',
  hide_role = false,
  title = 'Portfolio platform with a CMS',
  overlay_name = 'Portfolio platform with a CMS'
where slug = 'premium-portfolio-platform';

update projects set
  case_study = false,
  case_study_order = 0,
  case_study_title = 'Interactive wedding invitation',
  case_study_kicker = 'Product design · 2026',
  case_study_summary = 'A one-hand, one-page invitation that opens from a sealed envelope, with venue map and directions. Live.',
  case_study_sections = '[{"heading":"Problem","body":"An invitation has one job and a short window to do it: tell a guest when, where and how to get there, and sound like the couple rather than a template. A printed card cannot be corrected, and a group message gets buried. The couples wanted a link they could send out, and a guest who opens it on a phone should have everything in front of them without hunting."},{"heading":"Constraints","body":"Nine invitations, nine couples, about a week each, all built by me alone. Each went to more than 400 guests, most of them opening it on a phone. No app, no login, no instructions. And every couple wanted it to look like their wedding, not like the last one I made."},{"heading":"Decisions and trade-offs","body":"- One page instead of a site. I could have built pages for the venue, the schedule and the details. I kept one page and one scroll, which cost me the room to say much and made every line fight for its place. A guest with the link for eight seconds should not have to navigate.\n- Designed for a thumb, not a desktop shrunk down. One column, large targets, nothing that needs a second hand or a zoom. That ruled out the wide editorial layout that would look better in my portfolio. The guest is standing at a venue holding a phone, not at a laptop.\n- An envelope to open before the invitation. It is a tap before anything appears, which adds a step to the one thing they came for. I kept it because the envelope is the moment a link becomes an event, and the only place in the page where a small delay is the point."},{"heading":"What shipped","body":"One page that opens from a sealed envelope: the couple''s names, a countdown to the date, the venue on a map with directions, and the details a guest needs to arrive. Built with Next.js, React and TypeScript. Nine of these exist, each drawn for its own couple, each delivered in about a week."},{"heading":"Outcome","body":"Nine invitations, each sent to more than 400 guests. That is the one number I can give you: I did not track opens or RSVPs, and I will not invent a rate. What I can stand behind is the format, one link that a guest opens and reads in one hand, with the map and the countdown already there."}]'::jsonb,
  case_study_duration = 'About a week each',
  case_study_shipped = 'Nine invitations',
  case_study_team = 'Solo',
  role = 'Design and build',
  hide_role = false,
  title = 'Interactive wedding invitation',
  overlay_name = 'Interactive wedding invitation',
  full_description = 'This project reimagines the traditional wedding invitation as an immersive digital experience.

The experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.',
  description = 'This project reimagines the traditional wedding invitation as an immersive digital experience.

The experience was designed with a mobile-first approach, ensuring smooth performance across devices while maintaining an elegant and memorable presentation.'
where slug = 'interactive-wedding-invitation';

-- 2f. Viganium gallery: remove the two phone photos of the real pass (raw ISO expiry,
--     a name and a card number) and put a sample pass card first.
delete from project_gallery
where project_id = (select id from projects where slug = 'viganium-loyalty-wallet')
  and url like '%WhatsApp_Image_2026-07-19_at_3.15.%';

insert into project_gallery (project_id, media_type, media_id, url, caption, thumbnail_url, sort_order)
select id, 'card', '', 'Sample pass
1,250 points
Expires 19 Jul 2029', 'Pass preview, sample data', '', -1
from projects where slug = 'viganium-loyalty-wallet'
  and not exists (
    select 1 from project_gallery g
    where g.project_id = projects.id and g.media_type = 'card'
  );

commit;
