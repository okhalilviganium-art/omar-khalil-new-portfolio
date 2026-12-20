import { Suspense } from "react";
import { getProjectsRaw } from "@/lib/actions/portfolio";
import { getSiteSettings } from "@/lib/actions/site-settings";
import PortfolioList from "@/components/dashboard/portfolio/PortfolioList";
import CaseStudiesSettings from "@/components/dashboard/portfolio/CaseStudiesSettings";
import PortfolioLoading from "./loading";

export const dynamic = "force-dynamic";

export const metadata = { title: "Portfolio — Dashboard" };

export default async function PortfolioPage() {
  const [projects, settings] = await Promise.all([getProjectsRaw(), getSiteSettings()]);
  const caseStudyCount = projects.filter((p) => p.case_study === true).length;
  return (
    <Suspense fallback={<PortfolioLoading />}>
      <CaseStudiesSettings settings={settings} caseStudyCount={caseStudyCount} />
      <PortfolioList projects={projects} />
    </Suspense>
  );
}
