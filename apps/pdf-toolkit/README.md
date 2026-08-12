# PDF Toolkit

First application in the mobile utility apps ecosystem. Core functionality (Root-PRD.md §56): Image → PDF, PDF → Image, Merge PDF, Split PDF, Compress PDF, Rotate PDF, Extract pages, PDF viewer, PDF sharing.

See [PRD.md](PRD.md) for the full product spec and [Root-PRD.md](../../Root-PRD.md) for the ecosystem-wide architecture this app must follow.

## Status

Milestone 1 — Project Foundation (PRD.md §70) is done: native Android/iOS projects (generated via the React Native community CLI, package `com.mobileutility.pdftoolkit`), TypeScript, the `src/` folder architecture, theme (light/dark/system via `useTheme()`), navigation shell (Splash → Home → History/Settings, with a `ComingSoon` placeholder for each PDF tool), a first batch of shared components in `packages/ui`, and per-environment configuration (`.env.development`/`.env.staging`/`.env.production` → `appConfig`).

Not yet implemented: file picker/storage (Milestone 2), the PDF tools themselves (Milestones 3-8), history persistence (Milestone 8), ads/analytics (Milestones 9-10, `packages/ads`/`packages/analytics` are still interface stubs).

## Setup

From the repo root:

```
npm install
```

Then, from this directory:

```
npm run android   # requires an Android emulator/device + ANDROID_HOME set
npm run ios       # macOS + Xcode only
npm start         # Metro bundler
npm run typecheck
```

Use `npm run android:staging` / `npm run android:production` (and the `start:*`/`ios:*` equivalents) to bundle against `.env.staging` / `.env.production` instead of the development defaults — see `babel.config.js` and `src/app/config/appConfig.ts`.
