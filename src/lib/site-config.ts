// The site's canonical address (www, https): canonical links, og:url, og:image, sitemap.
export const SITE_URL = "https://www.echosoft.online";

// WhatsApp business/contact number (international format, digits only).
export const WHATSAPP_NUMBER = "213666627098";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// The order, demo and support forms post here (public by design: Formspree checks the origin).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpaoedd";

export const COMPANY_INFO = {
  name: "ECHO",
  brandLine: "BarberOS · SalonOS · SpaOS",
  supportPath: "/support",
} as const;
