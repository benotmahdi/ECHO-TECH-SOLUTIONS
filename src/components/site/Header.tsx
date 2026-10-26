import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { useT } from "@/lib/i18n";
import { useOpenLead } from "@/lib/lead";

export function Header() {
  const t = useT();
  const openLead = useOpenLead();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { hash: "home", label: t.nav.home },
    { hash: "features", label: t.nav.features },
    { hash: "businesses", label: t.nav.businesses },
    { hash: "why", label: t.nav.why },
    { hash: "contact", label: t.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-border/70 bg-[var(--header-bg)] backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex items-center" aria-label="ECHO">
          <Logo className="h-8 sm:h-9" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.hash}
              to="/"
              hash={link.hash}
              className="text-sm font-medium text-silver-dim transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/support"
            className="text-sm font-medium text-silver-dim transition-colors hover:text-foreground [&.active]:text-gold"
          >
            {t.nav.support}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => openLead("demo")}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-primary-hover"
          >
            {t.nav.demo}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background px-5 pb-6 pt-4 shadow-soft lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-silver-dim transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-base font-medium text-silver-dim transition-colors hover:bg-secondary hover:text-foreground"
            >
              {t.nav.support}
            </Link>
          </nav>
          <div className="mt-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openLead("demo");
              }}
              className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              {t.nav.demo}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
