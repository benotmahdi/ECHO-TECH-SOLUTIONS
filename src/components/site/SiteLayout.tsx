import { useState, type ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { LeadModal } from "./LeadModal";
import { LeadContext, type LeadKind } from "@/lib/lead";

/** Header, page, footer and the order/demo form, shared by every page including the 404. */
export function SiteLayout({ children }: { children: ReactNode }) {
  const [lead, setLead] = useState<LeadKind>(null);

  return (
    <LeadContext.Provider value={setLead}>
      <div className="flex min-h-svh flex-col bg-background font-body text-foreground">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
      <LeadModal kind={lead} onClose={() => setLead(null)} />
    </LeadContext.Provider>
  );
}
