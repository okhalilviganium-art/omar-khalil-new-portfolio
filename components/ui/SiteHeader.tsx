import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Sticky header for phones and tablets, where the nav dots are hidden. */
export default function SiteHeader() {
  return (
    <header className="site-head">
      <Link className="site-head-logo" href="/">
        {siteConfig.name}
      </Link>
      <nav className="site-head-links" aria-label="Main">
        <Link href="/work">Work</Link>
        <Link href="/#sec-cases">Cases</Link>
        <Link href="/#sec-5">Contact</Link>
        <a className="site-head-cta" href={`mailto:${siteConfig.email}`}>
          Email
        </a>
      </nav>
    </header>
  );
}
