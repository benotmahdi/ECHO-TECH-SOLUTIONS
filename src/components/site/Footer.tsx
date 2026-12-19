import { Mail } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useT } from "@/lib/i18n";
import { COMPANY_INFO, mailtoLink } from "@/lib/site-config";

export function Footer() {
  const t = useT();
  const links = [
    { hash: "features", label: t.nav.features },
    { hash: "setups", label: t.nav.setups },
    { hash: "pricing", label: t.nav.pricing },
  ];

  return (
    <footer className="bg-background-alt py-14">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md">
          <Logo className="h-10" />
          <p className="type-small mt-4 text-silver-dim">{t.footer.tagline}</p>
          <a
            href={mailtoLink()}
            className="type-small mt-2 inline-flex items-center gap-2 text-foreground transition-colors hover:text-gold"
          >
            <Mail className="h-4 w-4 text-gold" />
            <span>{COMPANY_INFO.email}</span>
          </a>
        </div>
        <div className="flex flex-col gap-4">
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-foreground">
            {links.map((link) => (
              <Link
                key={link.hash}
                to="/"
                hash={link.hash}
                className="transition-colors hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/support" className="transition-colors hover:text-gold">
              {t.nav.support}
            </Link>
            <Link to="/privacy" className="transition-colors hover:text-gold">
              {t.nav.privacy}
            </Link>
          </nav>
          <LanguageSwitcher className="self-start" />
        </div>
      </div>
      <div className="mx-auto mt-10 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 text-sm text-muted-foreground sm:px-8">
        <p>
          © {new Date().getFullYear()} {COMPANY_INFO.name}. {t.footer.rights}
        </p>
        <p>{COMPANY_INFO.brandLine}</p>
      </div>
    </footer>
  );
}
