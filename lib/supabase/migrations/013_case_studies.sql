-- =============================================
-- 013_case_studies.sql
-- Lets any project be shown as a case study and carry an in-depth story,
-- all edited from Dashboard > Portfolio > (project) > Case Study.
--
-- Idempotent: safe to run more than once.
-- =============================================

ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study          BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_order    INT     NOT NULL DEFAULT 0;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_title    TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_kicker   TEXT    NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_summary  TEXT    NOT NULL DEFAULT '';
-- [{ "heading": "The problem", "body": "Paragraphs, separated by blank lines" }, ...]
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_sections JSONB   NOT NULL DEFAULT '[]'::jsonb;
ALTER TABLE projects ADD COLUMN IF NOT EXISTS hide_role           BOOLEAN NOT NULL DEFAULT false;

-- Case-study meta box: Role (the existing role column), Duration, Shipped, Team
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_duration TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_shipped  TEXT NOT NULL DEFAULT '';
ALTER TABLE projects ADD COLUMN IF NOT EXISTS case_study_team     TEXT NOT NULL DEFAULT '';

-- Gallery: allow a text "card" item (e.g. a sample wallet pass).
-- For a card, url holds its lines of text, one per line, and caption its caption.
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
