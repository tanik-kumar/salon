# Aura Unisex Salon

A premium, production-ready salon frontend built with Next.js, React, TypeScript, and Tailwind CSS. The project includes a polished multi-page marketing site and a slot-booking experience designed to be connected to a real backend later.

## Overview

Aura Unisex Salon is a luxury, mobile-first salon website concept for a premium urban salon brand. The current implementation focuses on:

- strong visual presentation
- clear service discovery
- conversion-oriented calls to action
- a realistic appointment booking flow
- maintainable frontend architecture for future API integration

## Highlights

- Next.js App Router setup with TypeScript
- Tailwind-based design system with reusable UI primitives
- Dedicated Home, About, Services, Booking, and Contact pages
- Client-side booking flow with:
  - service and stylist selection
  - date and slot picking
  - validation via Zod
  - review-before-submit step
  - loading, success, and error states
  - localStorage-backed mock booking persistence
- Contact inquiry form with frontend-ready submission flow
- SEO basics:
  - page metadata
  - Open Graph basics
  - `robots.ts`
  - `sitemap.ts`
  - local business schema placeholder
- Placeholder gallery assets committed locally for clean repo portability

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Zod

## Project Structure

```text
app/                    App Router pages, layout, metadata routes
components/             UI, layout, booking, contact, and marketing sections
data/                   Typed mock content for services, stylists, site copy, bookings
lib/                    Shared types, utils, schemas, and mock services
public/gallery/         Local placeholder SVG gallery assets
.github/                Repo templates and automation
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Run in Development

```bash
npm run dev
```

Open `http://localhost:3000`

### Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Available Scripts

- `npm run dev` starts the local Next.js development server
- `npm run build` creates a production build
- `npm run start` serves the production build
- `npm run typecheck` runs strict TypeScript checks

## Booking Architecture

The appointment flow is intentionally structured so it can be swapped to a real backend with minimal UI changes.

Current implementation:

- mock service catalog in [`data/services.ts`](./data/services.ts)
- mock stylist data in [`data/stylists.ts`](./data/stylists.ts)
- seed bookings and slots in [`data/bookings.ts`](./data/bookings.ts)
- validation schema in [`lib/schemas/appointment.ts`](./lib/schemas/appointment.ts)
- local client-side persistence in [`lib/services/appointments.ts`](./lib/services/appointments.ts)

Future integration points:

- real database-backed availability
- admin panel for slot and stylist management
- WhatsApp, SMS, or email confirmations
- payment/deposit flows
- CRM or inquiry management

## Deployment Notes

Before deploying publicly, update:

- `metadataBase` in [`app/layout.tsx`](./app/layout.tsx)
- business address, contact details, and social links in [`data/site.ts`](./data/site.ts)
- placeholder gallery assets in [`public/gallery`](./public/gallery)
- booking service implementation in [`lib/services/appointments.ts`](./lib/services/appointments.ts)

## Accessibility and Quality

This project aims to maintain:

- semantic HTML structure
- visible labels and clear input states
- mobile-first responsive layout
- keyboard-friendly controls
- accessible booking feedback states

## Repository Standards

This repository includes:

- contribution guidance
- issue templates
- pull request template
- security reporting guidance
- CI for install, typecheck, and production build
- editor and Node version config
- `AGENTS.md` session handoff for future Codex resume context

## License

No open-source license has been selected yet. The repository is currently marked `UNLICENSED`, which means reuse, redistribution, and relicensing should not be assumed without explicit permission from the repository owner.

## Notes

- Gallery visuals are local SVG placeholders.
- Contact and booking submissions are mocked for frontend delivery.
- This repo is optimized for GitHub presentation and future backend expansion.
