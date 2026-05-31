## Vercel root 404: what we found

- `vite build` produces **SSR output**:
  - `dist/server/server.js`
  - `dist/client/assets/*`
- There is **no** `dist/index.html`.

## Why root `/` returns 404

- Setting `vercel.json.outputDirectory = "dist/client"` makes Vercel treat this as a static site.
- For SSR builds there is no `index.html` at that path, so Vercel returns 404 for `/`.

## Correct direction

- Deploy the Node SSR app entry `dist/server/server.js` (or use Vercel's Node/SSR adapter), not static `dist/client`.
- Keep the SPA rewrite only if needed for client-side routing; SSR should handle it.

