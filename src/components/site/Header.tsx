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
    { hash: "features", label: t.nav.features },
    { hash: "setups", label: t.nav.setups },
    { hash: "pricing", label: t.nav.pricing },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled ? "bg-[var(--header-bg)]" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="flex items-center" aria-label="ECHO">
          <Logo className="h-8 sm:h-9" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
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
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-colors duration-150 hover:bg-primary-hover"
          >
            {t.nav.demo}
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="bg-background-alt px-5 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                onClick={() => setOpen(false)}
                className="type-body rounded-xl px-3 py-3 font-medium text-silver-dim transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/support"
              onClick={() => setOpen(false)}
              className="type-body rounded-xl px-3 py-3 font-medium text-silver-dim transition-colors hover:bg-secondary hover:text-foreground"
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
