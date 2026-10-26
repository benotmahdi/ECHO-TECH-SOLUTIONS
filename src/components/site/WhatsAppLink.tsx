import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/site-config";

/**
 * Every WhatsApp link on the site: opens wa.me in a new tab with a prefilled first message,
 * without giving the new page a handle on this one or the address it came from.
 */
export function WhatsAppLink({
  message,
  className,
  children,
}: {
  message: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}
