# General Santos Hope Christian School Website

A Next.js (App Router) + Tailwind CSS website for General Santos Hope Christian School, ready to deploy on Vercel.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Next.js** (auto-detected). No extra config needed.
4. Deploy.

## Customize

- **Contact details / phone / email**: `app/page.tsx`
- **Inquiry form**: replace the `formspree.io/f/your-form-id` action in `app/page.tsx` with your Formspree endpoint (or another form handler / Next.js API route).
- **Images**: currently use Unsplash placeholders; swap with real campus photos (place in `public/` and update `src`).
- **Colors & fonts**: `tailwind.config.ts` and `app/layout.tsx`
