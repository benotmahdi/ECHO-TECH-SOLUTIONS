import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { SupportForm } from "@/components/site/SupportForm";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { useT } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/lang";
import { buildFaqJsonLd, pageHead } from "@/lib/seo";
import { COMPANY_INFO, mailtoLink } from "@/lib/site-config";

// The ECHO app's Support button opens https://www.echosoft.online/support: keep this path.
export const Route = createFileRoute("/support")({
  head: ({ match }) => {
    const lang = match.context.lang;
    const t = dictionaries[lang];
    return pageHead({
      lang,
      path: "/support",
      title: `${t.support.title} | ECHO`,
      description: t.support.description,
      jsonLd: buildFaqJsonLd(t.support.faq),
    });
  },
  component: SupportPage,
});

function SupportPage() {
  const t = useT();
  const s = t.support;

  return (
    <div className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="max-w-3xl">
        <h1 className="type-display font-semibold text-foreground">{s.title}</h1>
        <p className="type-lead mt-5 text-silver-dim">{s.lede}</p>
      </div>

      <section aria-labelledby="faq-title" className="mt-16 grid gap-10 lg:grid-cols-[0.42fr_1fr]">
        <div>
          <h2
            id="faq-title"
            className="type-head font-semibold text-foreground lg:sticky lg:top-24"
          >
            {s.faqTitle}
          </h2>
        </div>
        <div className="space-y-3">
          {s.faq.map((item) => (
            <details
              key={item.q}
              name="support-faq"
              className="group rounded-2xl bg-card px-6 py-2 transition-colors open:bg-secondary"
            >
              <summary className="type-lead flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-start font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-gold transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="type-body pb-5 text-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="ask"
        aria-labelledby="ask-title"
        className="mt-24 grid gap-10 lg:grid-cols-[0.42fr_1fr]"
      >
        <div>
          <h2 id="ask-title" className="type-head font-semibold text-foreground">
            {s.formTitle}
          </h2>
          <p className="type-body mt-4 text-silver-dim">{s.formSub}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppLink
              message={t.finalCta.whatsappMessage}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              {t.finalCta.whatsapp}
            </WhatsAppLink>
            <a
              href={mailtoLink(t.finalCta.emailSubject)}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
            >
              <Mail className="h-4 w-4 text-gold" />
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
        <SupportForm />
      </section>
    </div>
  );
}
