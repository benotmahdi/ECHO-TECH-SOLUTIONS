import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessageCircle } from "lucide-react";
import { SupportForm } from "@/components/site/SupportForm";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { useT } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/lang";

// The ECHO app's Support button opens https://www.echosoft.online/support: keep this path.
export const Route = createFileRoute("/support")({
  head: ({ match }) => {
    const t = dictionaries[match.context.lang];
    const title = `${t.support.title} | ECHO`;
    return {
      meta: [
        { title },
        { name: "description", content: t.support.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.support.description },
      ],
    };
  },
  component: SupportPage,
});

function SupportPage() {
  const t = useT();
  const s = t.support;

  return (
    <div className="mx-auto max-w-5xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
        {s.title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-silver-dim">{s.lede}</p>

      <section aria-labelledby="faq-title" className="mt-14">
        <h2 id="faq-title" className="text-2xl font-semibold text-foreground sm:text-3xl">
          {s.faqTitle}
        </h2>
        <div className="mt-6 divide-y divide-border rounded-3xl border border-border bg-card shadow-soft">
          {s.faq.map((item) => (
            <details key={item.q} className="group px-6 py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-start text-base font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="h-4 w-4 shrink-0 text-gold transition-transform group-open:rotate-180" />
              </summary>
              <p className="pb-5 text-base leading-relaxed text-silver-dim">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="ask"
        aria-labelledby="ask-title"
        className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.4fr]"
      >
        <div>
          <h2 id="ask-title" className="text-2xl font-semibold text-foreground sm:text-3xl">
            {s.formTitle}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-silver-dim">{s.formSub}</p>
          <WhatsAppLink
            message={t.whatsapp.message}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            <MessageCircle className="h-4 w-4" />
            {t.finalCta.whatsapp}
          </WhatsAppLink>
        </div>
        <SupportForm />
      </section>
    </div>
  );
}
