# UYIRAMUDHU (உயிர் அமுது) — Food Rescue & Donation

**உணவை காப்போம், உயிர்களை காப்போம். · Save Food. Save Lives.**

A full-stack food donation, rescue, Smart Food Splitter, QR handover, and Rescue Cascade platform built with React, Vite, Express, TypeScript, Firebase (Auth + Enterprise Firestore), Leaflet/OpenStreetMap, and Gemini AI server routes.

---

## Standalone Phase 0 Intro Page
The offline, self-contained Phase 0 intro and landing page is preserved at:
- `/public/uyiramudhu-phase0.html` (all PNG logo layers and Noto Sans Tamil TTF fonts embedded as base64; zero external network requests).

---

## Environment Variables
Create `.env` from `.env.example` (never commit secrets):
- `GEMINI_API_KEY` — Used **server-side only** by `server.ts` for `/api/ai/match-insights`, `/api/ai/safety-checklist`, and `/api/ai/impact-summary`.
- `APP_URL` — Public URL of the deployed application.

---

## Firebase Configuration
- **Project ID:** `boreal-nova-1jq9c`
- **Firestore Database ID (Enterprise Edition):** `ai-studio-uyiramudhufoodre-9dc417af-877c-40d3-992d-76310ad7bf5f`
- **Security Rules:** `/firestore.rules` (deployed)
- **Schema Blueprint:** `/firebase-blueprint.json`
- **Authentication:** Google Sign-In (`signInWithPopup`).
  - *Note:* Email/Password sign-in is not enabled by default; enable it in Firebase Console → Authentication → Sign-in method if desired.

### First Admin Bootstrap
The allowlisted initial admin email configured in `src/lib/types.ts` and `firestore.rules` is:
`gowthambalan34@gmail.com`

---

## Development, Testing & Production Build

```bash
# Install dependencies
npm install

# Run unit tests for pure domain logic (geo, food safety, splitter, workflow, analytics)
npx tsx --test src/lib/domain.test.ts

# Build frontend
npm run build

# Start Express + Vite dev server (port 3000)
npm run dev

# Start production server (serves dist/ + /api/* routes)
npm start
```

---

## Privacy & Food Safety Controls
- **Isolated Private Addresses:** Exact pickup addresses are stored in `/privateLocations/{donationId}` and revealed only to the donor, accepted receiver UIDs, and admins. Public listings show area/locality and rounded straight-line distances (`~1 km` coarsened coordinates).
- **Isolated Private Org Docs:** Registration numbers, contact phones/emails, and document references live in `/organisationPrivate/{orgId}` (owner + admin only).
- **Single-Use QR Handover:** QR codes encode only opaque random token IDs (no personal data) with a 6-character fallback code and a 5-attempt cap.
- **Test Data Exclusion:** Clearly labelled `[TEST]` fixtures seeded by admins are excluded from live public statistics and impact analytics.
- **FSSAI Pre-Launch Review Checklist:**
  - Verify surplus cooked food temperature holding & time-limit rules with local FSSAI guidelines.
  - Ensure all donors review allergen declarations before handover.
  - Publish formal Terms of Service, Privacy Policy, and food safety liability notice before broad public launch.
  - AI safety checklists and match summaries are strictly advisory and **do not** certify food safety.

---

## Honest Limitations / Optional External Setup
- **Scheduled Unattended Rescue Cascade:** Currently runs on-demand via the Admin Dashboard (`Run Rescue Cascade Pass`). Running unattended every few minutes requires Firebase Blaze plan + Cloud Functions / Cloud Scheduler.
- **Email / SMS / Push Delivery:** In-app notifications are persisted in Firestore with deduplication. External email, SMS, or push notifications require configuring providers (e.g., SendGrid/SES, Twilio, FCM).
- **Image File Storage:** Donor food photos are validated locally for type (JPEG/PNG/WebP) and size (≤ 5 MB) and metadata summary only is stored to avoid bloating Firestore documents. Full binary uploads require Firebase Storage provisioning.
- **Routing Distance:** Distances are rounded straight-line (Haversine) estimates rather than turn-by-turn road distances.
