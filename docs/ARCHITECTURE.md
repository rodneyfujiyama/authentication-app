# Architecture

This app is a front-end scaffold for collectible verification.

## Current Flow

1. A user lands on `/`.
2. The search bar calls `/api/records/[id]`.
3. The API looks up the ID in `src/data/fakeVerificationData.ts`.
4. If found, the user is routed to `/v/[id]`.
5. The verification page renders the record with reusable UI components.

## Important Files

- `src/data/fakeVerificationData.ts` - mock data source
- `src/types/verification.ts` - shared data model
- `src/app/api/records/[id]/route.ts` - mock lookup API
- `src/app/v/[id]/page.tsx` - public verification page
- `src/components/VerificationSearch.tsx` - ID search UI
- `public/media` - local demo images

## Replacing Mock Data Later

Keep the same `VerificationRecord` shape and replace these functions:

- `getRecordById`
- `getAllRecords`

The UI can stay mostly unchanged if the API returns the same shape.

## Current Boundaries

The app does not yet include authentication, uploads, database persistence,
admin editing, QR scanning, payments, or a real certificate authority workflow.
