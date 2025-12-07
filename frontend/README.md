# Frontend (LMS System)

Purpose: Client-side application for the Learning Management System. Provides interfaces for students, instructors, and admins to browse courses, consume content, complete assignments, view grades, and manage the platform.

## Folder Overview
- `src/`: Application source code
  - `components/`: Reusable UI components
  - `pages/`: Route-based views/screens
  - `layouts/`: Shells and layout wrappers
  - `hooks/`: Custom React hooks (or similar)
  - `context/`: Context providers (auth, theme, data)
  - `store/`: State management (Redux/Zustand/MobX/etc.)
  - `services/`: API clients and data fetching
  - `utils/`: Helpers and shared utilities
  - `styles/`: Global styles, variables, and CSS modules
  - `assets/`: Static assets (images, icons, fonts)
- `public/`: Static public files served as-is
- `tests/`: Unit/e2e tests
- `docs/`: Frontend-specific documentation

## Implementation Notes
Framework-agnostic starter. Choose React (Vite/Next.js), Vue (Nuxt/Vite), SvelteKit, or Angular. Suggested next steps:

1. Initialize the framework tooling (e.g., `npm create vite@latest` or `npx create-next-app`).
2. Set up routing, theming, and authentication flows.
3. Implement typed API layer in `services/` with error handling and retries.
4. Add design system/theming and accessibility checks.
5. Configure state management in `store/` with normalized entities.
6. Establish testing (unit, component, e2e) and CI.
7. Add performance budgets and analytics.

## Conventions
- Keep pages light; move logic into `components/`, `hooks/`, and `services/`.
- Co-locate tests near modules or under `tests/` per your preference.
- Use absolute imports with aliasing for readability.
