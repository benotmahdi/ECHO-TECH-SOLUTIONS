import { useState } from "react";
import {
  BarChart3,
  Boxes,
  LayoutDashboard,
  Minus,
  ScanBarcode,
  Search,
  Square,
  Users,
  UserSquare2,
  X,
} from "lucide-react";
import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { Money } from "./Money";

const tabIcons = [LayoutDashboard, ScanBarcode, Users, UserSquare2, Boxes, BarChart3];

// Sample prices of ui.items, in dinars; the cart holds items 0, 1 and 3 and its total adds up.
const PRICES = [1200, 900, 1800, 600, 2400, 800];
const CART = [0, 1, 3];
// The app's default commission rate (its settings: "Commission % (default: 40)").
const COMMISSION_PERCENT = 40;

function Bar({ value }: { value: number }) {
  return (
    <div className="flex h-full flex-col justify-end">
      <div
        className="w-full rounded-t-sm bg-primary hover:bg-primary-hover"
        style={{ height: `${value}%` }}
      />
    </div>
  );
}

function Row({ cells, muted = false }: { cells: ReactNode[]; muted?: boolean }) {
  return (
    <div className="grid grid-cols-4 gap-2 border-b border-border/60 px-3 py-2 text-[11px] last:border-0">
      {cells.map((cell, i) => (
        <span
          key={i}
          className={
            i === 0
              ? "font-medium text-foreground"
              : muted
                ? "text-muted-foreground"
                : "text-silver-dim tabular-nums"
          }
        >
          {cell}
        </span>
      ))}
    </div>
  );
}

export function AppMockup() {
  const t = useT();
  const [tab, setTab] = useState(0);
  const u = t.ui;

  const panels = [
    // Dashboard
    <div key="dash" className="grid gap-3 sm:grid-cols-3">
      {[
        { label: u.revenue, value: <Money amount={48500} /> },
        { label: u.sales, value: "37" },
        { label: u.clients, value: "24" },
      ].map((kpi) => (
        <div key={kpi.label} className="rounded-lg border border-border bg-secondary/40 p-3">
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{kpi.label}</p>
          <p className="mt-1 text-lg font-semibold text-foreground tabular-nums">{kpi.value}</p>
        </div>
      ))}
      <div className="rounded-lg border border-border bg-secondary/40 p-3 sm:col-span-2">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{u.today}</p>
        <div className="mt-3 grid h-24 grid-cols-12 items-end gap-1">
          {[35, 52, 40, 68, 74, 55, 82, 61, 90, 70, 84, 96].map((v, i) => (
            <Bar key={i} value={v} />
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-border bg-secondary/40 p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
          {u.cashSession}
        </p>
        <p className="mt-2 inline-flex items-center gap-2 text-xs text-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" />
          {u.open}
        </p>
        <p className="mt-3 text-[11px] text-muted-foreground">
          {u.expenses}: <Money amount={3200} />
        </p>
      </div>
    </div>,
    // POS
    <div key="pos" className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
      <div className="rounded-lg border border-border bg-secondary/40 p-3">
        <div className="mb-3 flex gap-2 text-[11px]">
          <span className="rounded-full bg-primary px-3 py-1 font-semibold text-primary-foreground">
            {u.services}
          </span>
          <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
            {u.products}
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {u.items.map((name, i) => (
            <div key={name} className="rounded-md border border-border bg-card p-3 text-center">
              <div className="mx-auto h-6 w-6 rounded bg-primary/20" />
              <p className="mt-2 truncate text-[11px] text-muted-foreground">{name}</p>
              <p className="text-[11px] font-medium text-foreground">
                <Money amount={PRICES[i]!} />
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col rounded-lg border border-border bg-secondary/40 p-3">
        <div className="flex-1 space-y-2 text-[11px]">
          {CART.map((i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-2 border-b border-border/60 pb-2"
            >
              <span className="truncate text-silver-dim">{u.items[i]}</span>
              <span className="font-medium text-foreground">
                <Money amount={PRICES[i]!} />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">{u.total}</span>
          <span className="font-semibold text-foreground">
            <Money amount={CART.reduce((sum, i) => sum + PRICES[i]!, 0)} />
          </span>
        </div>
        <div className="mt-3 rounded-md bg-primary hover:bg-primary-hover py-2 text-center text-xs font-semibold text-primary-foreground">
          {u.checkout}
        </div>
      </div>
    </div>,
    // Clients
    <div key="clients" className="rounded-lg border border-border bg-secondary/40">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-[11px] text-muted-foreground">
        <Search className="h-3.5 w-3.5" /> {u.search}
      </div>
      <Row cells={[u.clients, u.visits, u.loyalty, u.total]} muted />
      {[
        ["Amine", "12", "240", 36000],
        ["Sarah", "8", "160", 22400],
        ["Yacine", "21", "410", 58900],
        ["Nadia", "5", "90", 12100],
      ].map(([name, visits, points, spent]) => (
        <Row
          key={String(name)}
          cells={[name, visits, points, <Money key="m" amount={Number(spent)} />]}
        />
      ))}
    </div>,
    // Staff
    <div key="staff" className="grid gap-3 sm:grid-cols-2">
      {[
        ["Karim", 45500],
        ["Lina", 36900],
        ["Sofiane", 23500],
        ["Imane", 29000],
      ].map(([name, services]) => (
        <div
          key={String(name)}
          className="flex items-center justify-between rounded-lg border border-border bg-secondary/40 p-3"
        >
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-primary/20" />
            <div>
              <p className="text-xs font-medium text-foreground">{name}</p>
              <p className="text-[10px] text-muted-foreground">
                {u.commission} <bdi className="tabular-nums">{COMMISSION_PERCENT}%</bdi>
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-gold">
            <Money amount={(Number(services) * COMMISSION_PERCENT) / 100} />
          </span>
        </div>
      ))}
    </div>,
    // Inventory
    <div key="inv" className="rounded-lg border border-border bg-secondary/40">
      <Row cells={[u.products, u.stock, u.total, u.lowStock]} muted />
      {[
        ["Shampoo Pro", "24", 2400, "—"],
        ["Wax Matte", "6", 1800, u.lowStock],
        ["Beard Oil", "18", 3600, "—"],
        ["Nail Polish", "4", 1200, u.lowStock],
      ].map(([name, stock, value, alert]) => (
        <Row
          key={String(name)}
          cells={[name, stock, <Money key="m" amount={Number(value)} />, alert]}
        />
      ))}
    </div>,
    // Reports
    <div key="rep" className="grid gap-3 md:grid-cols-[1fr_1fr]">
      <div className="rounded-lg border border-border bg-secondary/40 p-3">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{u.revenue}</p>
        <div className="mt-3 grid h-28 grid-cols-7 items-end gap-2">
          {[45, 62, 58, 80, 72, 95, 66].map((v, i) => (
            <Bar key={i} value={v} />
          ))}
        </div>
      </div>
      <div className="space-y-2 rounded-lg border border-border bg-secondary/40 p-3 text-[11px]">
        {[
          [u.sales, "132"],
          [u.expenses, <Money key="m" amount={18400} />],
          [u.staff, "4"],
          [u.clients, "86"],
        ].map(([k, v]) => (
          <div
            key={String(k)}
            className="flex items-center justify-between border-b border-border/60 pb-2 last:border-0"
          >
            <span className="text-muted-foreground">{k}</span>
            <span className="font-medium text-foreground tabular-nums">{v}</span>
          </div>
        ))}
        <div className="mt-2 inline-block rounded-md border border-border px-3 py-1 text-[11px] text-silver-dim">
          {u.export}
        </div>
      </div>
    </div>,
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-soft">
      {/* Windows-style title bar */}
      <div className="flex items-center justify-between border-b border-border bg-secondary/70 px-3 py-2">
        <span className="text-[11px] font-medium text-silver-dim">
          ECHO — {t.showcase.tabs[tab]}
        </span>
        <div className="flex items-center gap-3 text-muted-foreground">
          <Minus className="h-3 w-3" />
          <Square className="h-2.5 w-2.5" />
          <X className="h-3 w-3" />
        </div>
      </div>

      <div className="grid md:grid-cols-[180px_1fr]">
        <div className="flex gap-1 overflow-x-auto border-b border-border bg-background/60 p-2 md:flex-col md:overflow-visible md:border-b-0 md:border-e md:border-border">
          {t.showcase.tabs.map((label, i) => {
            const Icon = tabIcons[i]!;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setTab(i)}
                className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-start text-[11px] font-medium transition-colors ${
                  tab === i
                    ? "bg-primary/15 text-gold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            );
          })}
        </div>
        <div className="min-h-[300px] p-4">{panels[tab]}</div>
      </div>
    </div>
  );
}
