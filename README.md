# Mobile Utility Apps Ecosystem

Monorepo for a portfolio of independent, ad-monetized React Native utility apps that share a common technical foundation. Full product and architecture rationale lives in [Root-PRD.md](Root-PRD.md); guidance for AI coding agents working in this repo lives in [CLAUDE.md](CLAUDE.md).

## Status

PDF Toolkit has a working native Android/iOS project through Milestone 2 — Project Foundation (theme, navigation, shared `packages/ui` components, environment config) and File Infrastructure (file picker, app-scoped storage, temp-file cleanup, sharing, permissions — `packages/storage`, `packages/permissions`) are both done. See [apps/pdf-toolkit/README.md](apps/pdf-toolkit/README.md). `packages/ads`, `packages/analytics`, and `packages/networking` are still interface stubs; per the PRD's build order (§65–66), those fill in alongside PDF Toolkit's next milestones (the PDF tools themselves, then monetization/analytics) rather than all upfront.

## Layout

```
apps/           one folder per independent app (each with its own PRD.md)
packages/       shared foundation code consumed by every app (ui, ads, analytics, storage, networking, permissions, config, utilities)
backend/        API/services — only populated once a feature actually requires a backend (Root-PRD.md §13)
infrastructure/ deployment/CI/CD config, added as it's needed
docs/           cross-app architecture and process docs
```

## Getting started

```
npm install
npm run typecheck
npm test
```

See [apps/pdf-toolkit/README.md](apps/pdf-toolkit/README.md) for how to run that app specifically (`npm run android`/`ios`/`start` from within `apps/pdf-toolkit`).

## Rules

Run `/rules` (a Claude Code command, see [.claude/commands/rules.md](.claude/commands/rules.md)) to check changes against the PRD's mandatory development rules before considering a feature done.
