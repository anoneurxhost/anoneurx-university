# Anoneurx University

The site at **university.anoneurx.com**. Pages: `/`, `/courses`, `/faculty`, `/intern`, `/contact`, `/support`

## Run

```bash
npm install
npm run dev        # http://localhost:5178
npm run typecheck
npm run build      # needs a browser once: npx playwright install chromium
```

## Addresses and links

Code always uses Anoneurx app paths, for example `<Link to="/university">` or `<Link to="/privacy">`.
`src/lib/site.ts` turns them into real addresses, on this site or another one, and
`src/lib/SiteRouter.tsx` plugs that into React Router. Keep `site.ts` in step with the website,
`anoneurx-opensource`, `anoneurx-university` and `anoneurx-blackwall` repos. Only `CURRENT_SITE` differs.

To add a page: add the route in `src/App.tsx`, its title in `src/components/RouteSEO.tsx`, and its
address in `public/sitemap.xml`. The build renders every sitemap address to static HTML.

## Deploy

Every push to `main` publishes to GitHub Pages. DNS: `CNAME` record `university` -> `anoneurxhost.github.io`.
