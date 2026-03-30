# AGENTS.md

This file is a resume handoff for future Codex sessions working in this repository.

## Project Identity

- Project: Aura Unisex Salon
- Type: premium salon marketing frontend with mock appointment booking
- Stack: Next.js App Router, React, TypeScript, Tailwind CSS, Zod
- Intended GitHub repo: `tanik-kumar/salon`

## Current State

The frontend is already implemented and repo scaffolding has been added.

Implemented:

- Home, About, Services, Booking, and Contact pages
- reusable UI components and layout components
- booking flow with validation, slot disabling, review step, success state, and local mock persistence
- placeholder gallery assets
- repo docs and GitHub templates
- CI workflow for install, typecheck, and build

Verified previously:

- `npm install`
- `npm run typecheck`
- `npm run build`

## Important Files

- `app/layout.tsx`
  global metadata and app shell
- `app/page.tsx`
  homepage composition and local business schema
- `app/book/page.tsx`
  booking route
- `components/booking/booking-form.tsx`
  core booking UI and submit flow
- `lib/schemas/appointment.ts`
  booking validation rules
- `lib/services/appointments.ts`
  mock booking persistence and slot collision handling
- `data/site.ts`
  business details, testimonials, FAQs, navigation, contact info
- `README.md`
  public repo overview

## Repo Conventions

- Keep the visual language premium and consistent.
- Prefer reusable components over page-local duplication.
- Preserve the current booking architecture so real backend integration remains easy.
- Keep TypeScript strict.
- Do not add an open-source license unless the owner explicitly chooses one.
  The project is currently marked `UNLICENSED` intentionally.

## Known Follow-up Work

These are the most likely next steps:

1. Push this local project into the GitHub repo.
2. Replace placeholder business details and gallery assets with real brand content.
3. Replace mock booking persistence with a real API or database layer.
4. Add real contact submission handling instead of mock-only behavior.
5. Update `metadataBase` and deployment URLs before production release.
6. Optionally add screenshots or a live demo URL to the README after deployment.

## Resume Checklist

When resuming, start with:

```bash
npm install
npm run typecheck
npm run build
```

If you need to inspect the booking flow first, open:

```text
components/booking/booking-form.tsx
lib/schemas/appointment.ts
lib/services/appointments.ts
```

If the task is about repo polish or GitHub presentation, inspect:

```text
README.md
CONTRIBUTING.md
SECURITY.md
.github/
```
