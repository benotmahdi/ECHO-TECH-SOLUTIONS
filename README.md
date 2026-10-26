# echosoft.online

Marketing site for ECHO, the offline point-of-sale software for barbershops, salons and spas
(BarberOS, SalonOS, SpaOS). English, French and Arabic.

Built with TanStack Start (React, server-rendered), Tailwind CSS 4 and three.js. Deployed on Vercel
from `main`; the repository is also connected to Lovable, which commits to `main` and syncs back.
Pushing to `main` publishes the site.

## Work on it

```sh
bun install
bun run dev        # http://localhost:8080
bun run build      # production build
bun run lint
```

`bun.lock` is the only lockfile. Lovable's sandbox installs with Bun and rewrites it; Vercel picks
the package manager from the lockfile, so it installs with Bun too. Do not add a package-lock.json:
Vercel prefers it over bun.lock and the two drift apart. `bunfig.toml` refuses package versions
published less than a day ago.

## Where things are

| What | Where |
| --- | --- |
| Pages | `src/routes/` (file-based routing; `__root.tsx` is the shell) |
| Texts in the three languages | `src/lib/i18n/en.ts`, `fr.ts`, `ar.ts` |
| WhatsApp number and Formspree endpoint | `src/lib/site-config.ts` (the only place they live) |
| Colours, fonts, theme tokens | `src/styles.css` |
| Server entry (SSR error page) | `src/server.ts` |

Do not rewrite pushed history (see `AGENTS.md`): Lovable keeps its own copy of it.
