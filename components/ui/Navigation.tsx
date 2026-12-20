"use client";

import { SECTIONS } from "@/lib/sections";

interface NavigationProps {
  goTo: (idx: number) => void;
}

export default function Navigation({ goTo }: NavigationProps) {
  return (
    <nav id="main-nav" aria-label="Section navigation">
      {SECTIONS.map((s, i) => (
        <button
          key={s.id}
          className={`nav-dot${i === 0 ? " active" : ""}`}
          data-section={i}
          data-label={s.label}
          onClick={() => goTo(i)}
          aria-label={`Go to ${s.label} section`}
          aria-current={i === 0 ? "true" : undefined}
          type="button"
        />
      ))}
    </nav>
  );
}
