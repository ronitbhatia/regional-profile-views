# Regional profile views (UI prototype)

Front-end concept demo: **one member identity** with **region-specific profile presentations** (example: United States vs United Kingdom). Explore a market editor, side-by-side comparison, and a field-level diff. Mock data lives in `src/data/profiles.ts`.

**Disclaimer:** Independent exploration. Not affiliated with or endorsed by LinkedIn Corporation. The concept is **not** intended to support inventing or misrepresenting employers, titles, dates, or credentials. See the in-app “Integrity and scope” section.

## Requirements

- Node.js 18+ recommended

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Static output is written to `dist/` and can be deployed to Vercel, Netlify, Cloudflare Pages, or similar.

## Tech stack

- [Vite](https://vitejs.dev/) + [React](https://react.dev/) + TypeScript

## Link previews (LinkedIn, Slack, etc.)

The app ships Open Graph tags and `public/og-image.png`. After deploy, if you change your production URL, update the absolute URLs in `index.html` (`og:url`, `og:image`, `twitter:image`, `canonical`).

To refresh what LinkedIn shows: use the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) and enter your live URL.

## Repository

https://github.com/ronitbhatia/regional-profile-views
