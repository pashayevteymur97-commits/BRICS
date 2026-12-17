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
| `NEXT_PUBLIC_SITE_URL` | `https://brics.az` | Your final domain, without a trailing `/` |
| `RESEND_API_KEY` | `re_…` | From resend.com → API Keys. Mark it **Sensitive** |
| `CONTACT_TO_EMAIL` | `hello@brics.az` | Where form requests arrive |
| `CONTACT_FROM_EMAIL` | `BRICS Interior <noreply@brics.az>` | Must use a domain verified in Resend |

After changing variables, redeploy (Deployments → ⋯ → Redeploy).

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel: **Add New → Project → Import** the repository. The framework (Next.js) is detected automatically; keep the default settings.
3. Add the environment variables above, then **Deploy**.

## Custom domain (e.g. brics.az)

1. Vercel → Project → **Settings → Domains → Add** `brics.az`, then also add `www.brics.az` and set it to redirect to `brics.az`.
2. At your domain registrar, add the DNS records that Vercel shows. Usually:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` record for `www` → `cname.vercel-dns.com`

   (Always use the exact values shown on the Vercel Domains page.)
3. Wait until Vercel shows **Valid Configuration** (minutes to a few hours). HTTPS is set up automatically.
4. Set `NEXT_PUBLIC_SITE_URL=https://brics.az` and redeploy.
5. In Resend → Domains, verify `brics.az` so the form can send from `noreply@brics.az`.
