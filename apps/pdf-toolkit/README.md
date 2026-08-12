# PDF Toolkit

First application in the mobile utility apps ecosystem. Core functionality (Root-PRD.md §56): Image → PDF, PDF → Image, Merge PDF, Split PDF, Compress PDF, Rotate PDF, Extract pages, PDF viewer, PDF sharing.

See [PRD.md](PRD.md) for the full product spec and [Root-PRD.md](../../Root-PRD.md) for the ecosystem-wide architecture this app must follow.

## Status

Milestone 1 — Project Foundation and Milestone 2 — File Infrastructure (PRD.md §70) are done:

- Native Android/iOS projects (React Native community CLI, package `com.mobileutility.pdftoolkit`), TypeScript, the `src/` folder architecture, theme (light/dark/system via `useTheme()`), navigation shell (Splash → Home → History/Settings, with a `ComingSoon` placeholder for each PDF tool), a first batch of shared components in `packages/ui`, and per-environment configuration (`.env.development`/`.env.staging`/`.env.production` → `appConfig`).
- File picker (PDF via `@react-native-documents/picker`'s SAF integration, images via `react-native-image-picker`), app-scoped file storage + temp-file cleanup (`@dr.pogodin/react-native-fs`, wired into Splash startup), file metadata persistence, sharing (`react-native-share`), and contextual permission requests (`react-native-permissions`) — see `packages/storage`, `packages/permissions`, `packages/ui`, and `src/services/*`.

Not yet implemented: the PDF tools themselves (Milestones 3-8), history UI (Milestone 8 — the metadata store it'll use already exists), ads/analytics (Milestones 9-10, `packages/ads`/`packages/analytics` are still interface stubs).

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
npm test
```

Use `npm run android:staging` / `npm run android:production` (and the `start:*`/`ios:*` equivalents) to bundle against `.env.staging` / `.env.production` instead of the development defaults — see `babel.config.js` and `src/app/config/appConfig.ts`.
