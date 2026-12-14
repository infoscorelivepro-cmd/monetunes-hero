# Monetunes – Hero section rebuild

Rebuild of the monetunes.com homepage hero in **React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure
- `src/components/Navbar.tsx` – responsive top bar, mobile menu with animated open/close
- `src/components/Hero.tsx` – headline, search form with a demo "scanning" state, societies strip
- `src/components/RoyaltyNetwork.tsx` – SVG diagram: societies connected to the Monetunes hub, with royalty "pulses" flowing into it
- `src/components/Logo.tsx` – lightweight vector logo mark
- `src/index.css` – Tailwind v4 theme tokens (brand red `#d51a36`, background `#0a0a0a`, Inter)

## Choices
- **Pixel-faithful layout** from the live site: same copy, 72px / 800 headline with tight tracking, brand red, dark background, two-column grid that stacks on tablet and mobile.
- **Animations are subtle**: staggered fade-up of the text, lines drawing in, a soft hub glow and small pulses travelling from each society to the hub (the product idea: royalties flowing back to you). All motion is disabled when the user has `prefers-reduced-motion`.
- **SVG instead of images** for the diagram: crisp at any size, no extra requests, fully responsive. Society names are text, not their trademarked logos.
- **Accessibility**: semantic `header/nav/main/section`, labelled input, `aria-label` on the diagram, `role="status"` for the scanning message, keyboard-friendly mobile menu.
- **No backend**: the form shows a demo "scanning" state; in production it would call the estimate API.

## SEO question – unique meta tags in a React + Vite SPA
Today every route returns the same `index.html`, so crawlers and social previews see identical title/description everywhere.
Without rebuilding the site, I would add per-route `<title>`, description, canonical and Open Graph tags with **react-helmet-async** (or React 19's native `<title>`/`<meta>` in components), driven by a small route → meta map or the Contentful fields.
Then I would **pre-render the routes at build time** (e.g. `vite-plugin-prerender`/`vite-ssg`-style prerendering, or a static generation step over the sitemap) so each URL ships real HTML with its own tags, which matters for social scrapers that do not run JavaScript.
Finally, generate a `sitemap.xml` from the same route list and add structured data (JSON-LD) on key pages.
