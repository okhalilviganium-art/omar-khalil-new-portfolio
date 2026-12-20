"use client";
import { useCallback, useEffect } from "react";
import { usePathname } from "next/navigation";
import { SECTIONS } from "@/lib/sections";

interface UseSectionNavigationReturn {
  goTo: (idx: number) => void;
  total: number;
}

/**
 * The homepage scrolls normally. This hook only scrolls to a section when a
 * nav dot or button asks for it, and keeps the active dot in step with what
 * is on screen.
 *
 * It used to pin every section to the viewport and swap them on wheel and
 * swipe, which clipped any section taller than the screen (the Work grid on
 * laptops, the Services cards on phones).
 */
export function useSectionNavigation(total: number = SECTIONS.length): UseSectionNavigationReturn {
  const pathname = usePathname();

  const setActive = useCallback((idx: number) => {
    document.querySelectorAll<HTMLElement>(".nav-dot").forEach((d) => {
      const on = d.dataset.section === String(idx);
      d.classList.toggle("active", on);
      if (on) d.setAttribute("aria-current", "true");
      else d.removeAttribute("aria-current");
    });
  }, []);

  const goTo = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= total) return;
      const el = document.getElementById(SECTIONS[idx].id);
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      setActive(idx);
    },
    [total, setActive]
  );

  useEffect(() => {
    if (pathname !== "/" || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const idx = SECTIONS.findIndex((s) => s.id === e.target.id);
          if (idx >= 0) setActive(idx);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname, setActive]);

  return { goTo, total };
}
