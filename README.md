# DENPEDENT DENTAL CARE — Full-Stack Website & Admin Portal

**100% Vercel-Native Next.js App Router** application built for **DENPEDENT Dental Care** (Market Plaza, First Floor, 12th Street, Makongeni, Thika, Kenya — opposite Family Bank).

## Architecture (Vercel Only — Zero Railway / Zero Separate Backend)
- **Framework:** Next.js 15 (App Router) + React 19 + Tailwind CSS v4 + TypeScript
- **Backend API:** Native Vercel Serverless Route Handlers under `src/app/api/`
  - `GET /api/health`
  - `GET/POST /api/services` & `PUT/DELETE /api/services/[id]`
  - `GET/POST /api/appointments`, `GET /api/appointments/stats`, & `PUT/DELETE /api/appointments/[id]`
  - `GET/PUT /api/settings`
  - `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`, `PUT /api/auth/change-password`
- **Storage:** Zero-WASM pure TypeScript store (`src/lib/store.ts`) — works out-of-the-box on Vercel Hobby plan, and automatically upgrades to permanent multi-instance persistence when **Upstash Redis** (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`) is connected from the Vercel Marketplace.

## Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) (Public Website) and [http://localhost:3000/admin](http://localhost:3000/admin) (Admin Portal).

## Deploying on Vercel Alone
1. Push to GitHub.
2. In Vercel Project Settings → **Build & Development Settings**, make sure **Framework Preset** is set to **Next.js** (not `Services`).
3. Deploy — Vercel automatically builds both the frontend and all `/api/*` backend routes together.
