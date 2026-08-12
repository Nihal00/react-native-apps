# PDF Toolkit

First application in the mobile utility apps ecosystem. Core functionality (Root-PRD.md §56): Image → PDF, PDF → Image, Merge PDF, Split PDF, Compress PDF, Rotate PDF, Extract pages, PDF viewer, PDF sharing.

See [PRD.md](PRD.md) for the full product spec (to be filled in) and [Root-PRD.md](../../Root-PRD.md) for the ecosystem-wide architecture this app must follow.

## Status

TypeScript source scaffolding only (`src/`) — no native Android/iOS project yet. Per Root-PRD.md §66–67, the shared foundation packages (`packages/*`) need to demonstrate launch → theme → navigation → storage → analytics → crash reporting → LevelPlay init → test ad formats before PDF Toolkit feature work (Milestone 3 onward) begins.

To generate the native project when that milestone starts:

```
npx @react-native-community/cli init PdfToolkit --directory . --skip-install
```

then reconcile the generated `android/`, `ios/`, `index.js`, `App.tsx`, and `metro.config.js` with the existing `src/` structure and `package.json` here.
