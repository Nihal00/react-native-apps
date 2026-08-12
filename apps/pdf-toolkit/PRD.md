# PDF Toolkit — Product Requirements Document

Document Version: 0.1 (draft template)
Status: Not started
Parent: [Root-PRD.md](../../Root-PRD.md)

> Structure required by Root-PRD.md §61. Sections below are placeholders except where the
> Root PRD already specifies an answer — fill in the rest before development starts.

## 1. Product Overview

_TBD_

## 2. Problem Statement

_TBD_

## 3. Goals

_TBD_

## 4. Non-Goals

_TBD_

## 5. Target Users

_TBD_

## 6. User Personas

_TBD_

## 7. User Stories

_TBD_

## 8. Feature Requirements

Core functionality (Root-PRD.md §56):

- Image → PDF
- PDF → Image
- Merge PDF
- Split PDF
- Compress PDF
- Rotate PDF
- Extract pages
- PDF viewer
- PDF sharing

Future (out of MVP scope): OCR, password protection, watermark, sign PDF, cloud sync.

## 9. UX Requirements

_TBD_

## 10. Technical Requirements

_TBD_

## 11. Architecture

Follows the shared foundation and modular `src/` structure defined in Root-PRD.md §6–7; all ad, analytics, and networking access goes through `packages/ads`, `packages/analytics`, `packages/networking` — never direct SDK calls (§62).

## 12. Data Model

_TBD_

## 13. API Requirements

_TBD — this app's core operations are local-first (Root-PRD.md §36); a backend is only introduced if a future feature (e.g. cloud sync) requires one._

## 14. Advertising Strategy

_TBD — must follow Root-PRD.md §16–19 (LevelPlay mediation, ad UX principles, rewarded ad strategy)._

## 15. Monetization

_TBD_

## 16. Analytics

_TBD — events go through `AnalyticsService` (Root-PRD.md §22)._

## 17. Privacy

_TBD_

## 18. Security

_TBD_

## 19. Performance

_TBD_

## 20. Testing

_TBD — see Root-PRD.md §46 for ecosystem-wide test scenarios to cover._

## 21. MVP Scope

_TBD_

## 22. Future Scope

_TBD_

## 23. KPIs

_TBD_

## 24. Release Plan

Development milestones already sequenced in Root-PRD.md §67: Project Setup → Shared Foundation → File Picker → Image→PDF → PDF→Image → Merge → Split → Compress → History → Ads → Analytics → Testing → Play Store Release.
