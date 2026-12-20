import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function SiteFooter() {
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
      {siteConfig.cv && (
        <>
          <Link href={siteConfig.cv}>CV</Link>
          <span aria-hidden="true"> · </span>
        </>
      )}
      <span>2026</span>
    </footer>
  );
}
