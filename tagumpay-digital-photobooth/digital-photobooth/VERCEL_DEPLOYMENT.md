# Vercel Hobby deployment checklist

- [ ] Push this repository to GitHub.
- [ ] Import the repository in Vercel as a Next.js project.
- [ ] Framework preset: Next.js; build command: `next build`; output: default.
- [ ] Set `NEXT_PUBLIC_SITE_URL` to the deployed HTTPS URL.
- [ ] Deploy and test on a phone; camera permissions require HTTPS.
- [ ] Before public event use, implement and verify Supabase pairing, private media storage, server-side gallery authorization, admin authentication, and expiry cleanup as described in README.

The current code is a local/browser-first version. Vercel deployment does not itself add cross-device transfer or cloud expiration.
