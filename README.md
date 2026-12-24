# BRICS Interior: website

Website for an interior design studio in Baku. Next.js 16 (App Router), TypeScript and Tailwind CSS 4.
Three languages: Azerbaijani (`/az`, default), English (`/en`), Russian (`/ru`).

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other commands: `npm run build`, `npm run lint`, `npm run typecheck`.

## Where to edit content

| What | File |
| --- | --- |
| Studio name, phone, WhatsApp, Instagram, email, address, map, hours | `data/site.ts` |
| Projects (portfolio) | `data/projects.ts` (instructions at the top of the file) |
| Services | `data/services.ts` |
| Team | `data/team.ts` |
| Testimonials | `data/testimonials.ts` |
| All interface texts (AZ / EN / RU) | `i18n/dictionaries/az.ts`, `en.ts`, `ru.ts` |
| Colours and fonts | `app/globals.css`, `lib/fonts.ts` |

Photos go in `public/images/…`. Image sizes and blurred previews are generated
automatically by `scripts/generate-image-data.mjs` before every `dev` and `build`.

**Everything marked `PLACEHOLDER` is sample content.** The images in `public/images`
are neutral illustrations and should be replaced with real photos.

## Environment variables

See `.env.example`. In Vercel add them in **Project → Settings → Environment Variables**:

| Name | Example | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.bricsinterior.com` | Your final domain, without a trailing `/` |
| `RESEND_API_KEY` | `re_…` | From resend.com → API Keys. Mark it **Sensitive** |
| `CONTACT_TO_EMAIL` | `info@bricsinterior.com` | Reply-to address for admin-panel mail |
| `CONTACT_FROM_EMAIL` | `BRICS Interior <noreply@bricsinterior.com>` | Must use a domain verified in Resend |

After changing variables, redeploy (Deployments → ⋯ → Redeploy).

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository. The framework (Next.js) is detected automatically; keep the default settings.
3. Add the environment variables above, then **Deploy**.

## Custom domain (bricsinterior.com)

1. Vercel → Project → **Settings → Domains → Add** `bricsinterior.com`, then also add `www.bricsinterior.com`. In this project the bare domain redirects to `www`.
2. At your domain registrar, add the DNS records that Vercel shows. Usually:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` record for `www` → `cname.vercel-dns.com`

   (Always use the exact values shown on the Vercel Domains page.)
3. Wait until Vercel shows **Valid Configuration** (minutes to a few hours). HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL=https://www.bricsinterior.com` and redeploy.
5. In Resend → Domains, verify `bricsinterior.com` so the admin panel can send from `noreply@bricsinterior.com`.
