import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/ui/SiteHeader";
import SiteFooter from "@/components/ui/SiteFooter";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Freelance",
  description: "Freelance packages and prices: launch kits, brand and motion, product films and CGI, landing pages and monthly retainers.",
  alternates: { canonical: "/freelance" },
};

/* Prices: edit them here. Delivery times only where one has been agreed. */
const PACKAGES = [
  { name: "Launch Kit", egp: "12,000", usd: "350", time: "10–14 days" },
  { name: "Brand + Motion", egp: "45,000", usd: "1,200", time: "Timeline agreed per project" },
  { name: "Product Film / CGI", egp: "60,000", usd: "1,500", time: "Timeline agreed per project" },
];

const EXTRAS = [
  { name: "Landing page", egp: "20,000", usd: "600", unit: "" },
  { name: "Retainer", egp: "15,000", usd: "400", unit: " a month" },
];

export default function FreelancePage() {
  return (
    <div className="sub-page">
      <SiteHeader />
      <main className="sub-main" id="main-content">
        <div className="section-label">Freelance</div>
        <h1>Work with me</h1>
        <p className="sub-lead">
          Fixed packages for freelance work from Cairo, priced in Egyptian pounds and US dollars.
          For anything that doesn&apos;t fit a package, send me the brief.
        </p>

        <div className="pkg-grid">
          {PACKAGES.map((p) => (
            <article className="pkg-card" key={p.name}>
              <h2>{p.name}</h2>
              <div className="pkg-price">
                From EGP {p.egp} / ${p.usd}
                <small>{p.time}</small>
              </div>
            </article>
          ))}
        </div>

        <div className="pkg-strip">
          {EXTRAS.map((p) => (
            <article className="pkg-card" key={p.name}>
              <h2>{p.name}</h2>
              <div className="pkg-price">
                From EGP {p.egp} / ${p.usd}
                {p.unit}
              </div>
            </article>
          ))}
        </div>

        <div className="sub-cta">
          <a className="btn-glow" href={`mailto:${siteConfig.email}?subject=Freelance%20enquiry`}>
            Email me the brief
          </a>
          <Link className="btn-outline-glow" href="/work">
            See the work
          </Link>
        </div>
        <p className="sub-note">Write to {siteConfig.email}</p>
      </main>
      <SiteFooter />
    </div>
  );
}
