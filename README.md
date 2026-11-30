# Bureau of Lost Pages

A small museum of original, animated 404 pages, live at https://404.harshbhx.cv.

- `public/index.html` is the archive (filing-cabinet gallery with live previews).
- `public/d/*.html` are the specimens: ten standalone pages, plain HTML, CSS and inline SVG. Each is linkable at `/d/<slug>`.
- `src/worker.js` is a tiny Cloudflare Worker in front of the static assets. Any path that matches no file returns a random specimen with a real HTTP 404. `/random` redirects to a random specimen.
- Light and dark themes follow the system setting, with a manual toggle. Animations respect `prefers-reduced-motion`.

No build step. To add a specimen, drop a page in `public/d/` and add it to `public/designs.json`.

Local preview: `npx wrangler dev`.
