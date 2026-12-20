"use client";

import { useState } from "react";
import type { SiteData } from "@/types";

import Decorative from "@/components/ui/Decorative";
import Topbar from "@/components/ui/Topbar";
import Navigation from "@/components/ui/Navigation";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CaseStudies from "@/components/sections/CaseStudies";
import Portfolio from "@/components/sections/Portfolio";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { useOrbParallax } from "@/hooks/useOrbParallax";
import { useEntranceAnimation } from "@/hooks/useEntranceAnimation";

export default function HomeClient({ initialData }: { initialData: SiteData }) {
  const [data] = useState<SiteData>(initialData);
  const { goTo } = useSectionNavigation();

  useOrbParallax();
  useEntranceAnimation();

  return (
    <div id="main-content" className="home-flow">
      <Decorative />
      <SiteHeader />
      <Topbar logo={data.topbar.logo} status={data.topbar.status} />
      <Navigation goTo={goTo} />

      <main>
        <Hero data={data.home} goTo={goTo} />
        <About data={data.about} stats={data.stats} />
        <CaseStudies data={data.caseStudies} />
        <Portfolio projects={data.projects} />
        <Services data={data.services} />
        <Contact data={data.contact} />
      </main>

      <SiteFooter resumeUrl={data.home.resumeUrl} />
    </div>
  );
}
