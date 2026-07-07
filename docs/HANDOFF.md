# Handoff Checklist

Use this before sending the project to another developer.

## Local Check

```bash
npm install
npm run check
npm run dev
```

Open:

- http://localhost:3000
- http://localhost:3000/v/106494282
- http://localhost:3000/api/records/106494282

## Do Not Send Generated Files

These should stay local:

- `node_modules`
- `.next`
- `.DS_Store`
- `tsconfig.tsbuildinfo`
- local `.env` files

They are already ignored by `.gitignore`.

## Suggested Git Setup

```bash
git init
git add .
git commit -m "Initial verification app scaffold"
```

Then push to the repo host you use.

## What To Tell The Next Developer

This is a Next.js front-end scaffold with mock data. The most important next
step is replacing `src/data/fakeVerificationData.ts` with a real database/API
while preserving the `VerificationRecord` shape.
