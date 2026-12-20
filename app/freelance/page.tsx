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
  {
    name: "Launch Kit", egp: "12,000", usd: "350", time: "10–14 days",
    desc: "A launch set for a new brand: a logo, a colour and type system, and the social templates to run it. Includes two logo directions, one refined to final files in SVG, PNG and PDF, a colour palette, a type pairing and six editable social post templates. Delivered as Figma files plus exported assets.",
    notIncluded: "website design or build, printed collateral, and copywriting.",
  },
  {
    name: "Brand + Motion", egp: "45,000", usd: "1,200", time: "Timeline agreed per project",
    desc: "A full identity with motion built in, for a company that already runs and needs to look the same everywhere. Includes a logo system and brand guidelines, a set of animated brand elements (logo sting, transitions, lower thirds), and templates for social and presentations. Delivered in Figma and After Effects with exports for each channel.",
    notIncluded: "campaign concepts beyond the identity, product photography, and web development.",
  },
  {
    name: "Product Film / CGI", egp: "60,000", usd: "1,500", time: "Timeline agreed per project",
    desc: "One product film that shows what the product is and how it works, built in 3D and motion. Includes script and storyboard, 3D modelling and look development of the product, animation, and delivery in three aspect ratios. Delivered as a master file plus 16:9, 9:16 and 1:1 cuts, ready for sound.",
    notIncluded: "live-action filming, voice-over recording, and paid media.",
  },
];

const EXTRAS = [
  {
    name: "Landing page", egp: "20,000", usd: "600", unit: "",
    desc: "One page designed and built to convert. Includes the page copy laid out, the page design, a responsive build in Next.js, and basic SEO and analytics setup. Delivered live on your domain, with one round of revisions after launch.",
    notIncluded: "multi-page websites, custom CMS or dashboard work, and ongoing maintenance.",
  },
  {
    name: "Retainer", egp: "15,000", usd: "400", unit: " a month",
    desc: "An ongoing design partner for a fixed block of time each month, for teams that ship every week. Includes a set monthly allocation of design and motion work, feedback in one thread, and source files for everything made. Priority on scheduling.",
    notIncluded: "work beyond the monthly allocation, and development outside design handoff.",
  },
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

        <p className="sub-lead">
          Every package starts with a short call to confirm scope. Prices are in EGP for work in Egypt and in USD for work abroad.
        </p>

        <div className="pkg-grid">
          {PACKAGES.map((p) => (
            <article className="pkg-card" key={p.name}>
              <h2>{p.name}</h2>
              <p>{p.desc}</p>
              <p className="pkg-not">Not included: {p.notIncluded}</p>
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
              <p>{p.desc}</p>
              <p className="pkg-not">Not included: {p.notIncluded}</p>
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
