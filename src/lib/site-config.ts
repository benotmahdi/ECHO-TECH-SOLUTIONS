// Replace with your real WhatsApp business number (international format, digits only).
export const WHATSAPP_NUMBER = "213666627098";

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// The order, demo and support forms post here (public by design: Formspree checks the origin).
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpaoedd";
