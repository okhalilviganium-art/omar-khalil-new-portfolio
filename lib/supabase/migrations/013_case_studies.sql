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
