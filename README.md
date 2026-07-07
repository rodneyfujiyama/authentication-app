# Authentication App

A front-end scaffold for verifying signed collectibles. It demonstrates the
core user-facing flow: choose a sample record, open a public verification page,
review provenance details, inspect supporting media, and copy the unique ID.

This is intentionally **UI + fake data only**. There is no database, auth,
uploads, or backend logic yet.

## Demo

```bash
npm install
npm run dev
```

Then open http://localhost:3000

For a guided walkthrough, see `DEMO.md`.

## Send This Repo To Another Developer

Before sending, make sure only source files are included. Do not send
`node_modules`, `.next`, `.DS_Store`, or `tsconfig.tsbuildinfo`.

Recommended handoff flow:

```bash
npm run check
git init
git add .
git commit -m "Initial verification app scaffold"
```

Then push it to GitHub, GitLab, Bitbucket, or zip the committed source files.
For more detail, see `docs/HANDOFF.md`.

## User-Facing Features

- Public home page with sample verification records
- Verification ID search backed by a mock API/database lookup
- Public verification detail page at `/v/[id]`
- Verified status badge
- Collectible hero area with real image support
- Provenance record with event, date, location, item type, event code, and batch ID
- Evidence media gallery with real photos and placeholders
- Copy-to-clipboard unique ID
- Item-not-found state
- Admin dashboard and item list placeholders

## Tech

- Next.js 14 (App Router) + TypeScript
- React 18
- CSS Modules
- Lucide React icons
- Static assets served from `public/media`

## Structure

```
src/
  app/
    layout.tsx            Root layout (imports global CSS)
    page.tsx              Home page
    api/records/[id]/     Mock database lookup API
    globals.css           Design tokens + base styles
    home.module.css
    v/
      verify.module.css
      [id]/page.tsx       Public verification page (looks up by ID)
    admin/
      page.tsx            Dashboard placeholder
      items/page.tsx      Items list placeholder
  components/             Small, reusable UI pieces
  data/
    fakeVerificationData.ts Fake records + lookup helpers
  types/
    verification.ts       Shared TypeScript types
```

## Useful Scripts

```bash
npm run dev        # local development
npm run build      # production build
npm run typecheck  # TypeScript only
npm run check      # typecheck + build
```

## Adding a backend later (Phase 2)

Swap the two helper functions in `src/data/fakeVerificationData.ts`
(`getRecordById`, `getAllRecords`) for real database/API calls. As long as
they return the same `VerificationRecord` shape from `src/types/verification.ts`,
none of the components need to change.

## Current Limits

- Records are stored in `src/data/fakeVerificationData.ts`
- The search API reads from the same fake data file
- Admin pages are read-only placeholders
- Images must be added manually to `public/media`
- Authentication, uploads, record editing, and real database persistence are not implemented
