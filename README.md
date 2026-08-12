# Mobile Utility Apps Ecosystem

Monorepo for a portfolio of independent, ad-monetized React Native utility apps that share a common technical foundation. Full product and architecture rationale lives in [Root-PRD.md](Root-PRD.md); guidance for AI coding agents working in this repo lives in [CLAUDE.md](CLAUDE.md).

## Status

Scaffold stage — the folder structure and package manifests exist, but the shared foundation packages and the first app (PDF Toolkit) are not yet implemented. Per the PRD's build order (§65–66), the shared foundation (theme, navigation, storage, analytics, ads abstraction) must be built and proven out before PDF Toolkit feature work begins.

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
```

`apps/pdf-toolkit` currently has TypeScript source scaffolding only — it does not yet have a native Android/iOS project. That gets generated with the React Native CLI (`npx @react-native-community/cli init`) as part of Milestone 1 in the PDF Toolkit build plan (Root-PRD.md §67), once the shared foundation packages exist.

## Rules

Run `/rules` (a Claude Code command, see [.claude/commands/rules.md](.claude/commands/rules.md)) to check changes against the PRD's mandatory development rules before considering a feature done.
