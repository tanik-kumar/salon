# Contributing

Thanks for contributing to Aura Unisex Salon.

## Before You Start

- Read the README for project setup and architecture context.
- Open an issue before making major structural or product-direction changes.
- Keep changes focused. Avoid mixing refactors with unrelated feature work.

## Local Setup

```bash
npm install
npm run dev
```

Before opening a pull request, run:

```bash
npm run typecheck
npm run build
```

## Contribution Expectations

- Preserve the premium visual language already established in the project.
- Prefer reusable components over page-specific duplication.
- Keep TypeScript strict and avoid introducing `any` without strong reason.
- Maintain accessibility basics such as labels, semantic markup, and usable keyboard flows.
- Keep booking flow changes structured so backend integration remains straightforward.

## Pull Request Guidelines

- Use a clear title that describes the user-facing or technical change.
- Explain why the change is needed.
- List testing performed.
- Include screenshots or short recordings for visible UI changes when possible.
- Call out any follow-up work or known limitations.

## Coding Notes

- Tailwind is used for styling with shared utility patterns in `app/globals.css`.
- Mock data lives under `data/`.
- Shared logic and validation live under `lib/`.
- Booking-related UI lives under `components/booking/`.

## Branching

Suggested branch naming:

- `feature/<short-name>`
- `fix/<short-name>`
- `docs/<short-name>`
- `chore/<short-name>`
