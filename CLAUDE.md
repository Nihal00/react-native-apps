# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository status

`apps/pdf-toolkit` has completed PRD.md Milestones 1-2. **Milestone 1 (Project Foundation)**: a real native Android/iOS project (generated via the React Native community CLI, `com.mobileutility.pdftoolkit`), TypeScript, the `src/` folder architecture, theme (light/dark/system), a navigation shell, a first batch of shared components in `packages/ui` (Button, Card, LoadingIndicator, EmptyState, ErrorState), and per-environment config (`.env.development`/`.env.staging`/`.env.production`). **Milestone 2 (File Infrastructure)**: file/image picking (`packages/ui`, backed by `@react-native-documents/picker` + `react-native-image-picker`), app-scoped file storage with temp-file cleanup wired into Splash startup, file metadata persistence, sharing, and contextual permission requests — all in `packages/storage` + `packages/permissions`, consumed via `src/services/{storage,permissions,filePicker}`. The PDF tools themselves are not built yet — Home links each tool tile to a `ComingSoon` placeholder pending Milestones 3-8. `packages/ads`, `packages/analytics`, and `packages/networking` are still interface/TODO stubs — those fill in alongside PDF Toolkit's own Milestones 9-10 rather than upfront. Follow the architecture below rather than inventing a different structure, and check `apps/<app-name>/PRD.md` before starting feature work on an app (per Root-PRD.md §61).

### Commands

```
npm install                 # from repo root — installs and links all workspaces
npm run typecheck           # runs `tsc --noEmit` in every workspace that defines it
npm test                    # runs `jest` in every workspace that defines it (pdf-toolkit, storage, utilities)
```

From `apps/pdf-toolkit` specifically: `npm run android`/`ios` (requires an emulator/device — Android needs `ANDROID_HOME` set, iOS needs macOS/Xcode), `npm start` (Metro), `npm run lint` (ESLint). `*:staging`/`*:production` script variants bundle against the corresponding `.env.*` file — see `apps/pdf-toolkit/README.md`. Native-module packages (document/image pickers, RNFS, share, permissions) need Jest manual mocks under `apps/pdf-toolkit/__mocks__/` since no real native binary is linked in the test process — add a new mock there for any future native dependency, following the existing ones as a template.

Every other `apps/*`/`packages/*` workspace still has no lint config or native build — those get added as each gains real implementation.

## What this ecosystem is

A portfolio of independent, ad-monetized React Native mobile utility apps (PDF Toolkit first, then Image Toolkit, AI Resume Builder, Expense Tracker, AI Interview Assistant, ...) that share a common technical foundation but are built, versioned, and released independently. Full rationale is in Root-PRD.md; the sections below extract what's decided and non-obvious.

## Baseline technical decisions (Root-PRD.md §70)

- **Framework**: React Native + TypeScript (strict mode), Android-first, iOS-ready.
- **Repository**: monorepo (Turborepo + pnpm are the suggested tooling, not yet set up).
- **State management**: local React state by default; Zustand only when a feature genuinely needs shared state — avoid global state and avoid Redux Toolkit unless Zustand proves insufficient.
- **Local storage**: MMKV / SQLite / AsyncStorage as appropriate — prioritize local-first, offline-capable functionality over backend dependency.
- **Backend**: only introduced when a feature actually needs accounts, cloud sync, AI processing, or payments (Node.js + TypeScript primary, FastAPI + Python for AI/ML services). Simple offline utility apps should not gain a backend just for consistency.
- **Database**: PostgreSQL (Supabase/Neon/Railway/managed) — only when a backend is justified.
- **Auth**: optional per app; anonymous usage is the default — never force account creation for basic utility features.
- **Ads**: Unity LevelPlay as the mediation layer over Unity Ads, AppLovin, and other networks.
- **Crash reporting**: Sentry.

## Monorepo layout (§31)

```
├── apps/
│   └── pdf-toolkit/       # only app scaffolded so far — add image-toolkit/resume-ai/
│                          # expense-tracker/etc. when their build-order phase starts (§65)
├── packages/              # shared code consumed by every app — currently interface/TODO
│   │                      # stubs only, no real implementations
│   ├── ui/
│   ├── ads/               # AdService interface stubbed — see §17
│   ├── analytics/         # AnalyticsService interface stubbed — see §22
│   ├── storage/
│   ├── networking/
│   ├── permissions/
│   ├── config/            # AppConfig type stubbed — see §28
│   └── utilities/
├── backend/                # empty — populate only once a feature needs it (§13)
│   ├── api/
│   └── services/
├── infrastructure/         # empty — CI/CD config added alongside the foundation (§45)
└── docs/
```

Don't scaffold a new `apps/*` folder ahead of its phase in the build order (§65) — the PRD's own MVP philosophy (§33) is against building ahead of need.

Within each app, the internal structure (§6) is:

```
src/
├── app/            # navigation, providers, config — app entry wiring
├── components/     # local common/buttons/cards/dialogs/loading components
├── features/<name>/  # components, screens, hooks, services, types, utils per feature
├── services/       # ads, analytics, api, storage, permissions — thin wrappers over packages/*
├── theme/          # colors, typography, spacing — never hardcode theme values in screens
├── utils/
├── types/
└── assets/
```

## Architectural rules that shape how code must be written

These are constraints from the PRD that affect where code goes, not generic best practices:

- **Never call ad SDKs (LevelPlay/Unity Ads/AppLovin) directly from feature code.** All ad access goes through the `AdService` interface already stubbed in [packages/ads/src/index.ts](packages/ads/src/index.ts) (`initialize`, `showBanner`, `showInterstitial`, `showRewarded`, `preloadInterstitial`, `preloadRewarded`, ...), so networks can be swapped without touching feature code (§17).
- **Never call an analytics/crash provider directly from feature code either** — go through the `AnalyticsService` interface stubbed in [packages/analytics/src/index.ts](packages/analytics/src/index.ts) (`trackAppOpened`, `trackFeatureUsed`, `trackFileProcessed`, `trackAdShown`, `trackRewardCompleted`, `trackPurchase`, `trackError`) so the provider is swappable (§22).
- **AI features must never call an AI provider directly from the mobile app with an embedded secret key.** The path is always `Mobile App → Backend API → AI Service → AI Provider`; AI/API secrets live only in the backend (§26, §37).
- **Prefer local, on-device processing over server round-trips** for utility operations (e.g. image/PDF processing) — cloud processing is the exception, justified only when technically necessary (§36).
- **Every app has independent identity**: its own package/bundle ID (e.g. `com.company.pdftoolkit`), branding, store listing, analytics config, ad config, and release pipeline — even though it shares `packages/*` (§29).
- **Ad UX rules**: no ads immediately on launch, no interrupting the same workflow repeatedly, interstitials only at natural transitions, rewarded ads must have a clear, understood benefit, and the app must remain fully functional when an ad fails to load (never gate core functionality on ad availability unless the product explicitly requires it) (§18, §47).
- **Permissions are contextual, not upfront** — request file/camera/etc. access only at the point of use, not during onboarding (§25).
- **File processing must never overwrite originals without confirmation**, must show progress, and must handle large/corrupted/unsupported files and low storage gracefully (§35).
- **No hardcoded user-facing strings** — architecture should stay i18n-ready (`locales/<lang>/translations.json`) even though English is the only initial locale (§50–51).

## Development lifecycle expectations (§32–34, §63–64)

- Each app ships as a small MVP first (solve the primary problem only), then iterates — don't build every feature before first release.
- A feature isn't "done" until it has loading/success/error/empty states, offline behavior considered, permissions handled correctly, analytics events wired, and ads integrated where required (§63).
- An app isn't release-ready until ad failure handling, rewarded-ad flow, analytics, and privacy policy are all verified, in addition to core flows (§64).

## Enforcing these rules

Run `/rules` (defined in [.claude/commands/rules.md](.claude/commands/rules.md)) to check the current diff, a path, or a PR against the PRD's §62 Shared Development Rules and Definition of Done checklist before considering feature work finished.

## Build order (§65–67)

The intended sequence is: shared RN foundation (navigation, theme, storage, analytics, crash reporting, ads abstraction, LevelPlay integration) → PDF Toolkit → Image Toolkit → AI Resume Builder → subsequent apps. Do not start product-specific feature work before the shared foundation (`packages/*`) exists and a minimal app can demonstrate launch → home → theme → navigation → storage → analytics → crash reporting → LevelPlay init → test banner/interstitial/rewarded ad.
