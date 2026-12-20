import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";

import { HeroVisual } from "@/components/site/HeroVisual";
import { PricingSection } from "@/components/site/PricingSection";
import { ProductExplorer } from "@/components/site/ProductExplorer";
import { Reveal } from "@/components/site/Reveal";
import { WhatsAppLink } from "@/components/site/WhatsAppLink";
import { useLang } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n/lang";
import { useOpenLead } from "@/lib/lead";
import { resolveScreenImage, type SetupVariant } from "@/lib/screens";
import { buildHomeJsonLd, pageHead } from "@/lib/seo";
import { COMPANY_INFO, mailtoLink } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const lang = match.context.lang;
    const t = dictionaries[lang];
    return pageHead({
      lang,
      path: "/",
      title: t.seo.title,
      description: t.seo.description,
      jsonLd: buildHomeJsonLd({
        lang,
        description: t.seo.description,
        offer: match.context.offer,
      }),
    });
  },
  component: SiteContent,
});

const CONTAINER = "mx-auto w-full max-w-[1440px] px-5 sm:px-8";

function SiteContent() {
  const { t, lang } = useLang();
  const setLead = useOpenLead();
  const [heroVariant, setHeroVariant] = useState<SetupVariant>("barberos");

  const barberShot = resolveScreenImage("barberos", "dashboard", "dark", lang);
  const salonShot = resolveScreenImage("salonos", "pos", "dark", lang);
  const spaShot = resolveScreenImage("spaos", "pos", "dark", lang);
  const arabicShot = resolveScreenImage("barberos", "pos", "dark", "ar");
  const financialsShot = resolveScreenImage("barberos", "financials", "dark", lang);

  const setupShots = [barberShot, salonShot, spaShot];

  return (
    <>
      {/* 1. HYBRID CINEMA HERO */}
      <section id="home" className="bg-background pb-16 pt-20 sm:pb-24 sm:pt-28">
        <div className={CONTAINER}>
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal immediate>
                <h1 className="type-display font-semibold text-foreground">{t.hero.title}</h1>
              </Reveal>
              <Reveal immediate delay={80}>
                <p className="type-lead mt-4 max-w-xl text-silver-dim sm:mt-6">{t.hero.sub}</p>
              </Reveal>
              <Reveal immediate delay={160}>
                <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => setLead("order")}
                    className="type-body inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-transform duration-150 hover:-translate-y-0.5 hover:bg-primary-hover"
                  >
                    {t.hero.order}
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLead("demo")}
                    className="type-body rounded-full bg-secondary px-6 py-3.5 font-semibold text-foreground transition-colors duration-150 hover:bg-card"
                  >
                    {t.hero.demo}
                  </button>
                  <WhatsAppLink
                    message={t.finalCta.whatsappMessage}
                    className="type-body inline-flex items-center gap-2 px-2 py-2 font-medium text-silver-dim transition-colors hover:text-foreground"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" />
                    {t.hero.whatsapp}
                  </WhatsAppLink>
                </div>
              </Reveal>
            </div>

            <Reveal immediate delay={120} className="lg:col-span-7">
              <HeroVisual variant={heroVariant} onSelectVariant={setHeroVariant} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE REAL-APP EXPLORER */}
      <section id="features" className="bg-background-alt py-20 sm:py-24">
        <div className={CONTAINER}>
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <h2 className="type-head font-semibold text-foreground">{t.explorer.title}</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <p className="type-body text-silver-dim">{t.explorer.sub}</p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <ProductExplorer />
          </Reveal>
        </div>
      </section>

      {/* 3. THREE SIGNATURE EDITIONS (REAL SCREENS + BRAND ACCENTS) */}
      <section id="setups" className="bg-background py-20 sm:py-24">
        <div className={CONTAINER}>
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <h2 className="type-head font-semibold text-foreground">{t.setups.title}</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <p className="type-body text-silver-dim">{t.setups.sub}</p>
            </Reveal>
          </div>

          <div className="space-y-8">
            {t.setups.items.map((item, i) => {
              const shot = setupShots[i]!;
              const barColor =
                item.id === "barberos"
                  ? "bg-primary"
                  : item.id === "salonos"
                    ? "bg-salon-fill"
                    : "bg-spa-fill";
              const textAccent =
                item.id === "barberos"
                  ? "text-gold"
                  : item.id === "salonos"
                    ? "text-salon"
                    : "text-spa";

              return (
                <Reveal key={item.id} delay={i * 70}>
                  <article className="grid items-center gap-8 rounded-3xl bg-card p-6 sm:p-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <span
                        className={`block h-1.5 w-14 rounded-full ${barColor}`}
                        aria-hidden="true"
                      />
                      <h3 className="type-subhead mt-6 font-semibold text-foreground">
                        {item.name}
                      </h3>
                      <p className={`type-body mt-2 font-medium ${textAccent}`}>{item.audience}</p>
                      <p className="type-body mt-4 text-foreground">{item.desc}</p>
                      <button
                        type="button"
                        onClick={() => setLead("order")}
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      >
                        {t.setups.cta}
                        <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                      </button>
                    </div>

                    <div
                      data-ui="true"
                      className="overflow-hidden rounded-2xl bg-background-alt p-2 lg:col-span-7"
                    >
                      <img
                        src={shot.src}
                        srcSet={shot.srcSet}
                        sizes="(min-width: 1024px) 780px, 92vw"
                        width={1366}
                        height={768}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        className="block aspect-video w-full rounded-xl object-cover"
                      />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. OFFLINE RELIABILITY, BACKUPS & WHATSAPP RECEIPTS */}
      <section id="offline" className="bg-background-alt py-20 sm:py-24">
        <div className={CONTAINER}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="type-head font-semibold text-foreground">{t.reliability.title}</h2>
                <p className="type-lead mt-5 text-silver-dim">{t.reliability.sub}</p>
              </Reveal>
              <Reveal delay={80}>
                <div data-ui="true" className="mt-8 overflow-hidden rounded-2xl bg-card p-2">
                  <img
                    src={financialsShot.src}
                    srcSet={financialsShot.srcSet}
                    sizes="(min-width: 1024px) 560px, 92vw"
                    width={1366}
                    height={768}
                    alt={t.explorer.tabs.financials}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-video w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {t.reliability.points.map((point, idx) => (
                <Reveal key={point.title} delay={idx * 60}>
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-card p-6 sm:p-8">
                    <div>
                      <h3 className="type-subhead font-semibold text-foreground">{point.title}</h3>
                      <p className="type-body mt-3 text-silver-dim">{point.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERNATIONAL LANGUAGES, CURRENCY & DELIVERY */}
      <section id="global" className="bg-background py-20 sm:py-24">
        <div className={CONTAINER}>
          <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <h2 className="type-head font-semibold text-foreground">{t.global.title}</h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <p className="type-body text-silver-dim">{t.global.sub}</p>
            </Reveal>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl bg-card p-6 sm:p-8">
                <div>
                  <h3 className="type-subhead font-semibold text-foreground">
                    {t.global.languagesTitle}
                  </h3>
                  <p className="type-body mt-3 text-silver-dim">{t.global.languagesBody}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {t.global.languages.map((langName) => (
                      <span
                        key={langName}
                        className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-foreground"
                      >
                        {langName}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  data-ui="true"
                  className="mt-8 overflow-hidden rounded-2xl bg-background-alt p-2"
                >
                  <img
                    src={arabicShot.src}
                    srcSet={arabicShot.srcSet}
                    sizes="(min-width: 1024px) 540px, 92vw"
                    width={1366}
                    height={768}
                    alt="ECHO Arabic RTL desktop interface"
                    loading="lazy"
                    decoding="async"
                    className="block aspect-video w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </Reveal>

            <div className="flex flex-col gap-8 lg:col-span-7">
              <Reveal delay={70} className="flex-1">
                <div className="h-full rounded-3xl bg-card p-6 sm:p-8">
                  <h3 className="type-subhead font-semibold text-foreground">
                    {t.global.currenciesTitle}
                  </h3>
                  <p className="type-body mt-3 text-silver-dim">{t.global.currenciesBody}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {t.global.currencies.map((code) => (
                      <span
                        key={code}
                        className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-semibold text-foreground tabular-nums"
                      >
                        {code}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={140} className="flex-1">
                <div className="h-full rounded-3xl bg-card p-6 sm:p-8">
                  <h3 className="type-subhead font-semibold text-foreground">
                    {t.global.deliveryTitle}
                  </h3>
                  <p className="type-body mt-3 text-silver-dim">{t.global.deliveryBody}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. COUNTRY-AWARE PRICING, COMMERCIAL TERMS & HARDWARE SPECS */}
      <PricingSection containerClass={CONTAINER} />

      {/* 7. DIRECT CLOSE CTA */}
      <section id="contact" className="bg-background py-20 sm:py-24">
        <div className={CONTAINER}>
          <Reveal>
            <div className="grid items-center gap-8 rounded-3xl bg-card p-6 sm:p-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 className="type-head font-semibold text-foreground">{t.finalCta.title}</h2>
                <p className="type-lead mt-4 max-w-xl text-silver-dim">{t.finalCta.sub}</p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-7 lg:justify-end">
                <button
                  type="button"
                  onClick={() => setLead("order")}
                  className="type-body inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-transform duration-150 hover:-translate-y-0.5 hover:bg-primary-hover"
                >
                  {t.hero.order}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setLead("demo")}
                  className="type-body rounded-full bg-secondary px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-background-alt"
                >
                  {t.hero.demo}
                </button>
                <WhatsAppLink
                  message={t.finalCta.whatsappMessage}
                  className="type-body inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-background-alt"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  {t.finalCta.whatsapp}
                </WhatsAppLink>
                <a
                  href={mailtoLink(t.finalCta.emailSubject)}
                  className="type-body inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-background-alt"
                >
                  <Mail className="h-4 w-4 text-gold" />
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
