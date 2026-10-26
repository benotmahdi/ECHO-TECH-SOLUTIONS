# echosoft.online

Marketing site for ECHO, the offline point-of-sale software for barbershops, salons and spas
(BarberOS, SalonOS, SpaOS). English, French and Arabic.

Built with TanStack Start (React, server-rendered), Tailwind CSS 4 and three.js. Deployed on Vercel
from `main`; the repository is also connected to Lovable, which commits to `main` and syncs back.
Pushing to `main` publishes the site.

## Work on it

```sh
npm ci
npm run dev        # http://localhost:8080
npm run build      # production build
npm run lint
```

## Where things are

| What | Where |
| --- | --- |
| Pages | `src/routes/` (file-based routing; `__root.tsx` is the shell) |
| Texts in the three languages | `src/lib/i18n/en.ts`, `fr.ts`, `ar.ts` |
| WhatsApp number and Formspree endpoint | `src/lib/site-config.ts` (the only place they live) |
| Colours, fonts, theme tokens | `src/styles.css` |
| Server entry (SSR error page) | `src/server.ts` |
| Build workaround for the TanStack manifest | `scripts/fix-tanstack-manifest.mjs` |

Do not rewrite pushed history (see `AGENTS.md`): Lovable keeps its own copy of it.
