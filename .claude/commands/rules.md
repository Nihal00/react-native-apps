---
description: Check the current changes (or a given path) against the ecosystem's mandatory rules from Root-PRD.md
argument-hint: "[path or PR#, optional — defaults to the current diff]"
---

Review $ARGUMENTS (or, if empty, the current git diff / staged changes) against the rules below, which are extracted verbatim in intent from [Root-PRD.md](../../Root-PRD.md). Do not restate rules that don't apply to the changed code. Report only concrete violations, each with the file/line and which rule it breaks — do not praise compliant code.

## Shared Development Rules (§62 — apply to every line of app or package code)

- TypeScript strict mode — no `any` used to bypass typing, no implicit any.
- Reusable components over duplication — new UI/logic that duplicates something in `packages/*` or an existing `components/common` should reuse or extend it instead.
- No hardcoded API secrets or keys anywhere in mobile app code.
- No direct ad SDK calls (LevelPlay/Unity Ads/AppLovin) from feature code — must go through `AdService` in `packages/ads`.
- No direct analytics/crash provider calls from feature code — must go through `AnalyticsService` in `packages/analytics`.
- No unnecessary global state — Zustand only when a feature genuinely needs cross-feature shared state; otherwise local React state.
- No unnecessary backend dependency — a feature must not require a backend unless it needs accounts, cloud sync, AI processing, payments, or cross-device sync (§13).
- Offline scenarios handled — no feature should hard-fail with no offline fallback/error state.
- Ad failures handled — core functionality must not be gated on an ad successfully loading/completing, unless the product explicitly requires it (§47).
- Production errors logged safely — no sensitive user data sent to analytics/crash reporting (§23, §579).
- Accessibility followed — touch targets, labels, contrast, no color-only indicators (§49).
- No unnecessary third-party packages — flag new dependencies that duplicate something already in the shared foundation.
- Reusable modules documented.

## Additional architectural constraints to check when relevant

- AI features: must call `Mobile App → Backend API → AI Service → AI Provider`, never the AI provider directly from the app with an embedded key (§37).
- File processing: never overwrite originals without confirmation; must show progress; must handle large/corrupted/unsupported files and low storage (§35).
- Permissions: requested contextually at point of use, never upfront in onboarding (§25).
- Theme: no hardcoded colors/spacing/typography in screens — pull from `theme/` (§9, §248).
- User-facing strings: no hardcoded strings that bypass the i18n/locale structure (§50–51).
- Local-first: utility processing (image/PDF/etc.) should happen on-device unless cloud processing is technically necessary (§36).

## Definition of Done check (§63 — only apply if the changes look feature-complete, not mid-progress)

For a feature that appears finished, confirm it has: loading state, success state, error state (with retry/cancel/help), empty state where applicable, offline behavior considered, permissions handled, analytics events added, ads integrated where required, tests for the business logic.

## Output

List each violation as: `file:line — rule broken — why it's a violation`. If nothing violates these rules, say so plainly instead of listing non-issues.
