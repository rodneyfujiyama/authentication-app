# Demo Guide

Use this guide for a short product walkthrough.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Two-Minute Demo

1. Start on `/`.
   Show that a customer can choose from sample verification records.

2. Search for `106494282`.
   The search bar calls the record lookup API and opens the matching page.

3. Open `/v/106494282`.
   This is the strongest demo page because it includes real LeBron James jersey
   imagery, signing proof, provenance, and a unique ID.

4. Point out the verified status.
   The page immediately communicates whether the item is authenticated.

5. Show the item hero.
   The main photo presents the actual signed collectible.

6. Show the provenance record.
   Explain that this is the audit trail: event, date, location, item type,
   event code, and batch ID.

7. Show the media gallery.
   Explain that gallery photos are the supporting evidence for the record.

8. Click "Copy ID".
   This is a small but real user-facing interaction.

9. Search for `000000000`.
   This shows the not-found state for an invalid verification ID.

10. Open `/admin` and `/admin/items`.
   These are scaffolds for a future internal workflow.

## What This Proves

- The public verification flow is working end to end.
- The ID search flow behaves like a database-backed lookup.
- The design system is responsive and component-based.
- The data model is simple enough to replace with a real API later.
- The app has multiple user-facing states, not just a static mockup.

## What Is Still Mocked

- No real database
- No login
- No record creation or editing
- No file upload workflow
- No real verification authority or payment flow
