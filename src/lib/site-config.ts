// The site's canonical address (www, https): canonical links, og:url, og:image, sitemap.
export const SITE_URL = "https://www.echosoft.online";

// WhatsApp business/contact number (international format, digits only).
export const WHATSAPP_NUMBER = "213666627098";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Public contact mailbox for sales, licensing, and support inquiries.
export const CONTACT_EMAIL = "contact@echosoft.online";

export const mailtoLink = (subject?: string) =>
  subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;

// The order, demo and support forms post here (public by design: Formspree checks the origin).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpaoedd";

export const COMPANY_INFO = {
  name: "ECHO",
  brandLine: "BarberOS · SalonOS · SpaOS",
  email: CONTACT_EMAIL,
  supportPath: "/support",
} as const;
