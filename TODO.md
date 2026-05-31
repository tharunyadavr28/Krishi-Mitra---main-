# TODO

- [x] Update `vercel.json` to fix 404s for client-side routes by adding a conservative SPA rewrite rule.
- [ ] Verify production deployment actually serves `/` (current runtime log shows `GET / → 404`).
- [ ] Ensure Vercel is building correct static output by checking project build output settings.
- [ ] Redeploy/repush with corrected Vercel config (likely `rewrites`/`buildCommand`/`outputDirectory` or framework adapter).

