# devfolio

Portfolio site for Zack Yuan, live at [zackyuan.dev](https://zackyuan.dev).

Next.js (App Router) · TypeScript · Tailwind CSS v4 · deployed on Vercel.

## Develop

```bash
npm install
npm run dev
```

## Contact form

The form posts straight from the browser to Formspree (`formEndpoint` in `lib/site.ts`).
Submissions land in the Formspree dashboard and the inbox it forwards to. No env vars needed.

## Layout

```
app/            routes, sections (app/components), OG image, icon
lib/site.ts     copy, links and project data
public/         images, CV, email-signature assets
docs/design-handoff/   design spec and HTML reference for this version
```
