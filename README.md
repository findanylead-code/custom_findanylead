# FindAnyLead — Next.js Landing Site

A custom-coded **Next.js (App Router)** landing site for FindAnyLead's done-for-you
cold email outreach service.

## Tech stack
- **Next.js 14** (App Router)
- **React 18**
- Plain CSS (global stylesheet, no Tailwind) using CSS variables for theming

## Project structure
```
findanylead-nextjs/
├── app/
│   ├── globals.css      # all styles (theme variables, layout, responsive, modal)
│   ├── layout.js        # root layout: fonts, metadata, favicon
│   └── page.js          # the full landing page (server component)
├── components/
│   ├── BookingModal.js  # client component — 3s booking pop-up
│   └── ScrollReveal.js  # client component — scroll-reveal animations
├── public/              # static assets (empty; favicon is inline SVG)
├── package.json
├── next.config.js
└── jsconfig.json        # enables "@/..." import alias
```

## Run locally
You need Node.js 18.18+ installed.

```bash
npm install      # install dependencies
npm run dev      # start dev server at http://localhost:3000
```

## Build for production
```bash
npm run build
npm run start
```

## Deploy to Vercel (recommended)
1. Push this folder to a GitHub repository.
2. Go to vercel.com → **Add New → Project** → import the repo.
3. Vercel auto-detects Next.js — leave all settings default → **Deploy**.
4. You get a live URL in ~1 minute. Every push to GitHub auto-redeploys.

## Notes
- The booking pop-up appears 3 seconds after page load and links to TidyCal.
- All "Book a Call" buttons link to: https://tidycal.com/findanylead/cold-email-outreach
- Fully responsive: phone, tablet, desktop.
- To change copy or pricing, edit `app/page.js`. To change colors, edit the
  `:root` variables at the top of `app/globals.css`.
