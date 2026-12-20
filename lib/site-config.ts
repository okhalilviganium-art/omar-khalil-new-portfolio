/**
 * Contact channels, in one place. (LinkedIn is set in Dashboard > Hero.)
 *
 * Leave a value empty ("") and the button or icon that uses it stays hidden.
 * Nothing else needs to change when you fill one in.
 */
export const siteConfig = {
  name: "Omar Khalil",
  fullName: "Omar Salah Attia Khalil",
  jobTitle: "Senior Product Designer",
  location: "Cairo, Egypt",
  email: "omar.s.khalil@icloud.com",

  /** WhatsApp: country code + number, digits only, e.g. "201234567890". */
  whatsapp: "",
  /** Shown on the Call button, e.g. "+20 100 000 0000". */
  phone: "",

  /** Where the "Download CV" button and the footer CV link point. Empty hides both. */
  cv: "",
};

export function whatsappUrl(): string {
  const digits = siteConfig.whatsapp.replace(/[^0-9]/g, "");
  if (!digits) return "";
  const text = encodeURIComponent("Hi Omar, I saw your portfolio and I'd like to talk.");
  return `https://wa.me/${digits}?text=${text}`;
}

export function phoneUrl(): string {
  const n = siteConfig.phone.replace(/[^0-9+]/g, "");
  return n ? `tel:${n}` : "";
}
