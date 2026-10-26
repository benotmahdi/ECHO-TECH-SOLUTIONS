import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useT } from "@/lib/i18n";

export function Footer() {
  const t = useT();
  const links = [
    { hash: "home", label: t.nav.home },
    { hash: "features", label: t.nav.features },
    { hash: "businesses", label: t.nav.businesses },
    { hash: "why", label: t.nav.why },
    { hash: "contact", label: t.nav.contact },
  ];

  return (
    <footer className="border-t border-border/60 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Logo className="h-10" />
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
        </div>
        <div className="flex flex-col gap-4">
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-silver-dim">
            {links.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/support" className="transition-colors hover:text-foreground">
              {t.nav.support}
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              {t.nav.privacy}
            </Link>
          </nav>
          <LanguageSwitcher className="self-start" />
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl px-5 text-xs text-muted-foreground sm:px-8">
        © {new Date().getFullYear()} ECHO. {t.footer.rights}
      </p>
    </footer>
  );
}
