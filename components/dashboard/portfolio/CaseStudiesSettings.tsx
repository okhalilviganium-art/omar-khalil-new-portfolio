"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/dashboard/shared/ToastProvider";
import { updateSiteSettings } from "@/lib/actions/site-settings";

interface Props {
  settings: Record<string, string>;
  caseStudyCount: number;
}

/** Heading and note of the homepage "Case studies" section. Which projects appear is set per project. */
export default function CaseStudiesSettings({ settings, caseStudyCount }: Props) {
  const router = useRouter();
  const { toast } = useToast();
  const [label, setLabel] = useState(settings["cases_label"] || "");
  const [title, setTitle] = useState(settings["cases_title"] || "");
  const [note, setNote] = useState(settings["cases_note"] || "");
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(false);

  const save = async () => {
    setSaving(true);
    const fd = new FormData();
    fd.append("cases_label", label);
    fd.append("cases_title", title);
    fd.append("cases_note", note);
    const res = await updateSiteSettings(fd);
    setSaving(false);
    if (res.success) {
      toast("Case studies section saved");
      router.refresh();
    } else {
      toast(res.error || "Save failed", "error");
    }
  };

  return (
    <div className="dash-section" style={{ margin: "2rem 2rem 0" }}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: ".6rem", width: "100%" }}
        aria-expanded={open}
      >
        <i className={`bi ${open ? "bi-chevron-down" : "bi-chevron-right"}`} />
        <span className="dash-section-title" style={{ margin: 0, border: 0, padding: 0 }}>
          Homepage &quot;Case studies&quot; section
        </span>
        <span style={{ marginLeft: "auto", fontFamily: "'Space Mono',monospace", fontSize: ".62rem", color: "var(--text-muted)" }}>
          {caseStudyCount} {caseStudyCount === 1 ? "project" : "projects"} shown
        </span>
      </button>

      {open && (
        <>
          <div style={{ fontSize: ".75rem", color: "var(--text-muted)", marginTop: ".75rem" }}>
            To add or remove a project, open it and use the Case Study tab. The section is hidden when no project is marked.
          </div>
          <div className="dash-grid dash-grid-2" style={{ marginTop: "1rem" }}>
            <div className="dash-field">
              <label>Small label</label>
              <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Case studies" />
            </div>
            <div className="dash-field">
              <label>Heading</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Three projects, in depth" />
            </div>
            <div className="dash-field" style={{ gridColumn: "1 / -1" }}>
              <label>Note under the cards</label>
              <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="Leave empty to hide" />
            </div>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <button className="dash-btn dash-btn-save" onClick={save} disabled={saving}>
              <i className="bi bi-check-lg" /> {saving ? "Saving..." : "Save section"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
