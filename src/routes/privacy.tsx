import { Link, createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle } from "lucide-react";
import { useT } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/lang";
import { buildPrivacyJsonLd, pageHead } from "@/lib/seo";
import { COMPANY_INFO, mailtoLink } from "@/lib/site-config";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) => {
    const lang = match.context.lang;
    const t = dictionaries[lang];
    const title = `${t.privacy.title} | ECHO`;
    return pageHead({
      lang,
      path: "/privacy",
      title,
      description: t.privacy.description,
      jsonLd: buildPrivacyJsonLd({
        lang,
        title,
        description: t.privacy.description,
      }),
    });
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const t = useT();
  const p = t.privacy;

  return (
    <article className="mx-auto w-full max-w-[1440px] px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <div className="max-w-3xl">
        <h1 className="type-display font-semibold text-foreground">{p.title}</h1>
        <p className="type-lead mt-5 text-silver-dim">{p.lede}</p>
        <p className="type-small mt-3 text-muted-foreground">{p.updated}</p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {p.sections.map((section) => (
          <section key={section.title} className="rounded-2xl bg-card p-6 sm:p-8">
            <h2 className="type-subhead font-semibold text-foreground">{section.title}</h2>
            <div className="mt-4 space-y-3">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-body text-silver-dim">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link
          to="/support"
          hash="ask"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          {p.supportLink}
        </Link>
        <WhatsAppLink
          message={t.finalCta.whatsappMessage}
          className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
        >
          <MessageCircle className="h-4 w-4 text-gold" />
          {p.whatsapp}
        </WhatsAppLink>
        <a
          href={mailtoLink(t.finalCta.emailSubject)}
          className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
        >
          <Mail className="h-4 w-4 text-gold" />
          {COMPANY_INFO.email}
        </a>
      </div>
    </article>
  );
}
