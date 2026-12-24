# VaultPlay

A clean, professional video manager for **your own videos**: upload videos you own, organise them into playlists, watch them, and download your own files back.

> VaultPlay is not a downloader for other people's content. Only upload videos you own or have permission to use.

## Pages (separate file per page)
Home, My Videos, Playlists, Upload, Video Details, Settings, Help, plus Privacy Policy, Terms of Service, Refund & Cancellation, Cookie Policy, Disclaimer and Licence — each its own HTML file in `public/`.

## Architecture
- Frontend: `public/` (HTML/CSS/JS, responsive, favicon, animations)
- Backend API: `api/` (Vercel serverless) and `server/` (local Node server, no dependencies)
- Shared logic: `lib/store.js`
- Android app: `android/` (WebView wrapper), built by GitHub Actions

## Storage (honest limits)
Demo storage: video files stay in the user's browser (IndexedDB) on their device; the API keeps metadata in server memory only and may reset.

## Supabase backend
`supabase/schema.sql` creates `vaultplay_videos` + `vaultplay_playlists` tables, a private `vaultplay-videos` storage bucket, and owner-only RLS policies. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` in backend/serverless env only — never in frontend code.

## Run locally
```bash
npm start        # http://localhost:3000
npm test         # automated tests
npm run loadtest # 100 concurrent users simulation
```

## Licence
MIT — see `LICENSE`.
