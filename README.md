# devfolio

Portfolio site for Zack Yuan, live at [zackyuan.dev](https://zackyuan.dev).

Next.js (App Router) · TypeScript · Tailwind CSS v4 · deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Contact form

The form posts to `/api/contact`, which sends email through [Resend](https://resend.com).
Set these in Vercel (and `.env.local` for local testing):

| Variable | Required | Notes |
|---|---|---|
| `RESEND_API_KEY` | yes | Without it the form shows an error with a direct email link. |
| `CONTACT_FROM` | recommended | A sender on a domain verified in Resend, e.g. `Portfolio <hello@zackyuan.dev>`. Defaults to Resend's test sender. |
| `CONTACT_TO` | no | Defaults to the site email in `lib/site.ts`. |

## Layout

```
app/            routes, sections (app/components), contact API, OG image, icon
lib/site.ts     copy, links and project data
public/         images, CV, email-signature assets
docs/design-handoff/   design spec and HTML reference for this version
```
