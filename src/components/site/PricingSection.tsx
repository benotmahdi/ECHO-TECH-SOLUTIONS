import { useEffect, useState } from "react";
import { useRouteContext } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { useLang } from "@/lib/i18n";
import type { Lang } from "@/lib/i18n/lang";
import { useOpenLead } from "@/lib/lead";
import { fetchDevOfferForCountry, inferDevCountryFromTimeZone } from "@/lib/market";
import {
  formatOfferAmount,
  formatOfferRange,
  type AlgeriaMarketOffer,
  type ResolvedMarketOffer,
  type StandardMarketOffer,
} from "@/lib/market-types";

type RenderedPlan = {
  id: string;
  name: string;
  period: string;
  price: string;
  desc: string;
  note: string;
  cta: string;
  highlights: string[];
};

type RenderedSpec = {
  label: string;
  value: string;
};

function interpolateVars(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}

function buildDzVars(offer: AlgeriaMarketOffer, lang: Lang): Record<string, string> {
  return {
    live: String(offer.foundingClientsLive),
    left: String(offer.foundingSpotsLeft),
    softwareFounding: formatOfferAmount(offer.softwareFounding, offer.currency, lang),
    softwareStd: formatOfferAmount(offer.softwareStandard, offer.currency, lang),
    siteFounding: formatOfferAmount(offer.siteFounding, offer.currency, lang),
    siteStd: formatOfferAmount(offer.siteStandard, offer.currency, lang),
    siteRenewal: formatOfferAmount(offer.siteRenewalYear2, offer.currency, lang),
    syncedFounding: formatOfferAmount(offer.syncedFounding, offer.currency, lang),
    syncedValue: formatOfferAmount(offer.syncedValue, offer.currency, lang),
    syncedSaving: formatOfferAmount(offer.syncedSaving, offer.currency, lang),
    syncedStd: formatOfferAmount(offer.syncedStandard, offer.currency, lang),
    syncedRenewal: formatOfferAmount(offer.syncedRenewalYear2, offer.currency, lang),
    split: formatOfferAmount(offer.syncedSplitInstallment, offer.currency, lang),
    upgradeDelta: formatOfferAmount(offer.syncedUpgradeDelta, offer.currency, lang),
    extraPcFounding: formatOfferAmount(offer.extraPcFounding, offer.currency, lang),
    extraPcStd: formatOfferAmount(offer.extraPcStandard, offer.currency, lang),
    hardwareMin: formatOfferAmount(offer.hardwareBundleMin, offer.currency, lang),
    hardwareMax: formatOfferAmount(offer.hardwareBundleMax, offer.currency, lang),
    zero: formatOfferAmount(0, offer.currency, lang),
  };
}

function buildStandardVars(offer: StandardMarketOffer, lang: Lang): Record<string, string> {
  return {
    barberSalon: formatOfferAmount(offer.lifetimeBarberSalon, offer.currency, lang),
    spa: formatOfferAmount(offer.lifetimeSpa, offer.currency, lang),
    savePct: String(offer.annualSavePct),
    annual: formatOfferAmount(offer.annualSoftware, offer.currency, lang),
    monthly: formatOfferAmount(offer.monthlySoftware, offer.currency, lang),
    monthlySynced:
      offer.monthlySynced != null
        ? formatOfferAmount(offer.monthlySynced, offer.currency, lang)
        : "",
    siteSetup:
      offer.standaloneSiteSetup != null
        ? formatOfferAmount(offer.standaloneSiteSetup, offer.currency, lang)
        : "",
    siteMonthly:
      offer.standaloneSiteMonthly != null
        ? formatOfferAmount(offer.standaloneSiteMonthly, offer.currency, lang)
        : "",
    syncedRange: formatOfferRange(offer.fullSyncedMin, offer.fullSyncedMax, offer.currency, lang),
    care: offer.careAnnual != null ? formatOfferAmount(offer.careAnnual, offer.currency, lang) : "",
    syncHosting:
      offer.syncHostingAnnual != null
        ? formatOfferAmount(offer.syncHostingAnnual, offer.currency, lang)
        : "",
    extraPc:
      offer.extraPcLifetime != null
        ? formatOfferAmount(offer.extraPcLifetime, offer.currency, lang)
        : "",
    zero: formatOfferAmount(0, offer.currency, lang),
  };
}

function joinClauses(...parts: (string | null | undefined)[]): string {
  return parts
    .map((part) => (part ?? "").trim())
    .filter(Boolean)
    .join(" ");
}

/**
 * Displays strictly the visitor's IP-locked country pricing and native currency
 * resolved server-side with zero public market or currency switchers.
 */
export function PricingSection({ containerClass }: { containerClass: string }) {
  const { t, lang } = useLang();
  const setLead = useOpenLead();
  const { offer: initialOffer } = useRouteContext({ from: "__root__" });

  const [offer, setOffer] = useState<ResolvedMarketOffer>(initialOffer);
  const [selectedPlan, setSelectedPlan] = useState<string>(() =>
    initialOffer.kind === "dz" ? "dzSoftware" : "lifetime",
  );
  const [lifetimeEdition, setLifetimeEdition] = useState<"barberSalon" | "spa">("barberSalon");

  useEffect(() => {
    setOffer(initialOffer);
  }, [initialOffer]);

  // Local development timezone fallback only when localhost has no geo header or ?country= param.
  useEffect(() => {
    if (!import.meta.env.DEV || initialOffer.resolved) return;
    const inferred = inferDevCountryFromTimeZone();
    if (!inferred) return;
    let cancelled = false;
    void fetchDevOfferForCountry({ data: inferred }).then((next) => {
      if (!cancelled) {
        setOffer(next);
        setSelectedPlan(next.kind === "dz" ? "dzSoftware" : "lifetime");
      }
    });
    return () => {
      cancelled = true;
    };
  }, [initialOffer.resolved]);

  const p = t.pricing;
  let badge: string | null = null;
  let plans: RenderedPlan[];
  let specs: RenderedSpec[];

  if (offer.kind === "dz") {
    const vars = buildDzVars(offer, lang);
    const fmt = (text: string) => interpolateVars(text, vars);
    const dz = p.byMarket.dz;
    badge = fmt(dz.badge);
    const dzPrices: Record<string, number> = {
      dzSoftware: offer.softwareFounding,
      dzSynced: offer.syncedFounding,
      dzSite: offer.siteFounding,
    };
    plans = dz.plans.map((plan) => ({
      id: plan.id,
      name: plan.name,
      period: fmt(plan.period),
      price: formatOfferAmount(dzPrices[plan.id] ?? offer.softwareFounding, offer.currency, lang),
      desc: fmt(plan.desc),
      note: fmt(plan.note),
      cta: plan.cta,
      highlights: plan.highlights.map(fmt),
    }));
    specs = dz.specs.map((spec) => ({ label: spec.label, value: fmt(spec.value) }));
  } else {
    const vars = buildStandardVars(offer, lang);
    const fmt = (text: string) => interpolateVars(text, vars);
    const std = p.byMarket.standard;
    plans = std.plans.map((plan) => {
      if (plan.id === "lifetime") {
        const amount =
          lifetimeEdition === "barberSalon" ? offer.lifetimeBarberSalon : offer.lifetimeSpa;
        return {
          id: plan.id,
          name: plan.name,
          period: fmt(plan.period),
          price: formatOfferAmount(amount, offer.currency, lang),
          desc: fmt(plan.desc),
          note: joinClauses(
            fmt(plan.noteBase),
            offer.careAnnual != null ? fmt(plan.noteCare) : null,
            offer.extraPcLifetime != null ? fmt(plan.noteExtraPc) : fmt(plan.noteExtraPcGeneric),
          ),
          cta: plan.cta,
          highlights: plan.highlights.map(fmt),
        };
      }
      if (plan.id === "annual") {
        return {
          id: plan.id,
          name: plan.name,
          period: fmt(plan.period),
          price: formatOfferAmount(offer.annualSoftware, offer.currency, lang),
          desc: fmt(plan.desc),
          note: fmt(plan.note),
          cta: plan.cta,
          highlights: plan.highlights.map(fmt),
        };
      }
      if (plan.id === "monthly") {
        return {
          id: plan.id,
          name: plan.name,
          period: fmt(plan.period),
          price: formatOfferAmount(offer.monthlySoftware, offer.currency, lang),
          desc: joinClauses(
            fmt(plan.desc),
            offer.monthlySynced != null ? fmt(plan.monthlySyncedAddendum) : null,
          ),
          note: fmt(plan.note),
          cta: plan.cta,
          highlights: plan.highlights.map(fmt),
        };
      }
      const hasStandaloneSite =
        offer.standaloneSiteSetup != null && offer.standaloneSiteMonthly != null;
      return {
        id: plan.id,
        name: plan.name,
        period: fmt(plan.period),
        price: formatOfferRange(offer.fullSyncedMin, offer.fullSyncedMax, offer.currency, lang),
        desc: hasStandaloneSite ? fmt(plan.descWithSite) : fmt(plan.descSyncedOnly),
        note: joinClauses(
          fmt(plan.noteBase),
          offer.syncHostingAnnual != null ? fmt(plan.noteSyncHosting) : null,
          offer.monthlySynced != null ? fmt(plan.noteMonthlySynced) : null,
        ),
        cta: plan.cta,
        highlights: plan.highlights.map(fmt),
      };
    });
    const specList = [
      std.specs.seats,
      offer.extraPcLifetime != null ? std.specs.extraPcExact : std.specs.extraPcGeneric,
      std.specs.upgradeCredit,
      offer.careAnnual != null ? std.specs.careExact : std.specs.careFallback,
      offer.syncHostingAnnual != null ? std.specs.syncExact : std.specs.syncFallback,
      std.specs.windows,
    ];
    specs = specList.map((spec) => ({ label: spec.label, value: fmt(spec.value) }));
  }

  const activePlan = plans.find((item) => item.id === selectedPlan) ?? plans[0]!;

  return (
    <section id="pricing" className="bg-background-alt py-20 sm:py-24">
      <div className={containerClass}>
        <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-5">
            <h2 className="type-head font-semibold text-foreground">{p.title}</h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7">
            <p className="type-body text-silver-dim">{p.sub}</p>
            {badge ? <p className="type-small mt-3 font-medium text-gold">{badge}</p> : null}
          </Reveal>
        </div>

        {/* Plan selector + active local price + software edition toggle */}
        <Reveal delay={80}>
          <div className="grid items-start gap-8 rounded-3xl bg-card p-6 sm:p-8 lg:grid-cols-12">
            <div className="flex flex-col gap-3 lg:col-span-5">
              {plans.map((plan) => {
                const active = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    aria-pressed={active}
                    className={`flex items-center justify-between gap-4 rounded-2xl px-6 py-4 text-start transition-colors duration-150 ${
                      active
                        ? "bg-secondary text-foreground"
                        : "bg-background-alt text-silver-dim hover:text-foreground"
                    }`}
                  >
                    <span className="type-lead font-semibold">{plan.name}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className="type-body font-semibold text-gold tabular-nums">
                        {plan.price}
                      </span>
                      <span
                        className={`h-3 w-3 shrink-0 rounded-full ${
                          active ? "echo-beacon bg-primary" : "bg-border"
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-4">
                  <p className="type-head font-semibold text-gold tabular-nums">
                    {activePlan.price}
                  </p>
                  <p className="type-body text-silver-dim">{activePlan.period}</p>
                </div>

                {offer.kind === "standard" && activePlan.id === "lifetime" ? (
                  <div
                    className="inline-flex items-center gap-1 rounded-full bg-secondary p-1"
                    role="group"
                    aria-label={p.editionLabel}
                  >
                    {(["barberSalon", "spa"] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setLifetimeEdition(tier)}
                        aria-pressed={lifetimeEdition === tier}
                        className={`rounded-full px-3 py-1 text-sm font-semibold ${
                          lifetimeEdition === tier
                            ? "bg-card text-foreground"
                            : "text-silver-dim hover:text-foreground"
                        }`}
                      >
                        {tier === "barberSalon" ? p.barberSalonLabel : p.spaLabel}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>

              <p className="type-body mt-5 text-foreground">{activePlan.desc}</p>
              <p className="type-small mt-3 text-silver-dim">{activePlan.note}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {activePlan.highlights.map((item) => (
                  <li key={item} className="type-body flex items-start gap-2.5 text-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setLead("order")}
                  className="type-body inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
                >
                  {activePlan.cta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setLead("demo")}
                  className="type-body rounded-full bg-secondary px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-background-alt"
                >
                  {t.hero.demo}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Commercial Terms & Windows Hardware Specs */}
        <Reveal delay={140}>
          <div className="mt-8 rounded-3xl bg-card p-6 sm:p-8">
            <h3 className="type-subhead font-semibold text-foreground">{p.termsTitle}</h3>
            <dl className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => (
                <div key={spec.label} className="rounded-2xl bg-secondary/60 p-6">
                  <dt className="type-small font-semibold text-gold">{spec.label}</dt>
                  <dd className="type-body mt-2 text-foreground">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
