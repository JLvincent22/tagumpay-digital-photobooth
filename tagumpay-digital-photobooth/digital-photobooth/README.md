# Tagumpay Digital Photobooth

A responsive Next.js photobooth starter built around the two supplied Tagumpay photostrip artworks. It is designed for GitHub and Vercel Hobby deployment.

## Included and working in the browser

- Two selectable 1435 × 2048 photostrip backgrounds based on the supplied artwork.
- Camera permission flow and live preview using `getUserMedia` (requires HTTPS except on localhost).
- Six sequential photo captures, individual photo thumbnails, and retake-by-restarting the session.
- Canvas composition that places captured photos into the six frame regions without stretching.
- Static PNG export, individual photo downloads, and browser-based printing with copy count.
- Actual short video clips recorded from the camera with `MediaRecorder`; an independently downloadable WebM montage is composed in the browser. This is real recorded footage, not animated still photos.
- QR code generation and a gallery route. The current gallery storage is browser-local and therefore only works in the same browser/device that created it.
- A starter settings dashboard.

## Important deployment and feature boundaries

This repository is a working browser-side photobooth starter, **not yet a production multi-device/cloud service**. The uploaded request includes secure smartphone-to-host pairing, cloud gallery delivery, administrator authentication, server-enforced 48-hour deletion, and storage monitoring. Those require a configured backend. The current QR gallery stores the strip in that browser's `localStorage`; it cannot retrieve it from another phone/computer. The dashboard is explicitly a settings starter, not a secure administrator console. Do not expose this as a production public kiosk while treating those backend features as complete.

The included `.env.example` reserves the Supabase configuration. The recommended next implementation is Supabase Auth + private Storage + Realtime, with server-side API routes using `SUPABASE_SERVICE_ROLE_KEY` (server-only), signed gallery tokens, strict RLS, and an external free scheduler calling an idempotent cleanup endpoint. Never put a service-role key in a `NEXT_PUBLIC_` variable. Enforce expiry in every gallery/download API request as `completed_at + interval '48 hours'`; a scheduled cleanup is only for physical deletion and must not be the access-control mechanism.

The live export is WebM, because browser-side MP4 encoding is not consistently supported. The source recordings are genuine camera clips. The generated WebM composition preserves the chosen artwork as its background and overlays each recorded clip in its corresponding frame area. Browser/OS support for `MediaRecorder` varies; Chrome and Edge on current Android/desktop are recommended.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. Camera access works on `localhost`; deployed camera access requires HTTPS.

## Build check

```bash
npm run build
```

## Deploy with GitHub + Vercel Hobby

1. Create a GitHub repository and push this project:

   ```bash
   git init
   git add .
   git commit -m "Initial Tagumpay Digital Photobooth"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/tagumpay-digital-photobooth.git
   git push -u origin main
   ```

2. In Vercel, choose **Add New → Project**, import the repository, and keep the detected Next.js settings.
3. Add environment variables from `.env.example` if you configure Supabase. Set `NEXT_PUBLIC_SITE_URL` to your Vercel domain.
4. Deploy. Vercel Hobby is sufficient for this frontend starter; no paid Vercel feature is required by the included code.
5. Open the HTTPS deployment and allow camera permissions.

## Supabase backend setup (for the multi-device production version)

Create a Supabase project and configure the following before enabling cross-device pairing:

- Auth: admin-only accounts; disable public sign-up for the admin console.
- Private Storage buckets: `photobooth-media` (private).
- Database tables: `booth_sessions` (id, token_hash, status, created_at, completed_at, expires_at), `booth_media` (id, session_id, object_path, media_type, created_at), and `booth_settings`.
- Enable Realtime only for the minimal session signaling table.
- RLS: no anonymous table-wide read/write policies. Use server-side route handlers to validate one-time pairing tokens and issue short-lived signed upload/download URLs.
- Store only a hash of gallery/pairing tokens. Use cryptographically random tokens and rate-limit pairing attempts.
- Add a cleanup worker outside Vercel Hobby Cron (for example, a free external scheduler calling a protected endpoint). The endpoint must delete expired storage objects and rows idempotently. Regardless of cleanup timing, gallery APIs must reject requests as soon as `expires_at <= now()`.

The Supabase schema and secure API routes are intentionally not fabricated in this starter: they must be implemented and tested with your actual project keys and policies before public use. The included browser-local 48-hour notice is not a substitute for server-side expiration or deletion.

## Project structure

```text
app/
  page.tsx                 Main photobooth flow
  gallery/[token]/page.tsx Browser-local gallery page
  layout.tsx               App metadata and global styles
  globals.css              Responsive interface
public/templates/          Original supplied photostrip artworks
.env.example               Optional backend environment variables
```

## Privacy

Camera and microphone access are requested only after the user presses **Enable camera**. The browser preview and current session processing happen client-side. No media is uploaded by the included starter. If you add cloud storage, publish a privacy notice, restrict access with signed URLs, and implement deletion before using it with event participants.
