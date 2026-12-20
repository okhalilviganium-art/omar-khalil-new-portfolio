import Link from "next/link";
import { siteConfig, cvUrl, CV_ARIA_LABEL } from "@/lib/site-config";

/** resumeUrl: the CV uploaded in the dashboard, when the page has it. */
export default function SiteFooter({ resumeUrl }: { resumeUrl?: string } = {}) {
  return (
    <footer className="site-foot">
      <span>{siteConfig.fullName}</span>
      <span aria-hidden="true"> · </span>
      <span>{siteConfig.location}</span>
      <span aria-hidden="true"> · </span>
      <Link href="/work">Work</Link>
      <span aria-hidden="true"> · </span>
      <Link href="/freelance">Freelance</Link>
      <span aria-hidden="true"> · </span>
      <a href={cvUrl(resumeUrl)} target="_blank" rel="noopener noreferrer" download aria-label={CV_ARIA_LABEL}>
        Download CV
      </a>
      <span aria-hidden="true"> · </span>
      <span>2026</span>
    </footer>
  );
}
