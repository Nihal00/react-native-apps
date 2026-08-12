# Mobile Utility Apps Ecosystem

Monorepo for a portfolio of independent, ad-monetized React Native utility apps that share a common technical foundation. Full product and architecture rationale lives in [Root-PRD.md](Root-PRD.md); guidance for AI coding agents working in this repo lives in [CLAUDE.md](CLAUDE.md).

## Status

PDF Toolkit has a working native Android/iOS project with its Milestone 1 foundation (theme, navigation, a first batch of shared `packages/ui` components, environment config) in place — see [apps/pdf-toolkit/README.md](apps/pdf-toolkit/README.md). The rest of `packages/*` (ads, analytics, storage, networking, permissions) are still interface stubs; per the PRD's build order (§65–66), those get filled in alongside PDF Toolkit's next milestones (file infrastructure, then the PDF tools themselves) rather than all upfront.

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

See [apps/pdf-toolkit/README.md](apps/pdf-toolkit/README.md) for how to run that app specifically (`npm run android`/`ios`/`start` from within `apps/pdf-toolkit`).

## Rules

Run `/rules` (a Claude Code command, see [.claude/commands/rules.md](.claude/commands/rules.md)) to check changes against the PRD's mandatory development rules before considering a feature done.
