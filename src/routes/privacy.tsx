import { Link, createFileRoute } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
import { useT } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/lang";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) => {
    const t = dictionaries[match.context.lang];
    const title = `${t.privacy.title} | ECHO`;
    return {
      meta: [
        { title },
        { name: "description", content: t.privacy.description },
        { property: "og:title", content: title },
        { property: "og:description", content: t.privacy.description },
      ],
    };
  },
  component: PrivacyPage,
});

function PrivacyPage() {
  const t = useT();
  const p = t.privacy;

  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <h1 className="text-4xl font-semibold leading-tight text-foreground sm:text-5xl">
        {p.title}
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-silver-dim">{p.lede}</p>
      <p className="mt-3 text-sm text-muted-foreground">{p.updated}</p>

      <div className="mt-14 space-y-12">
        {p.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-semibold text-foreground">{section.title}</h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-silver-dim">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/support"
          hash="ask"
          className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          {p.supportLink}
        </Link>
        <WhatsAppLink
          message={t.whatsapp.message}
          className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          <MessageCircle className="h-4 w-4" />
          {p.whatsapp}
        </WhatsAppLink>
      </div>
    </article>
  );
}
