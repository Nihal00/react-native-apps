# Backend API

Not yet implemented. A backend is introduced only when an app feature actually needs it — user accounts, cloud sync, AI processing, payments, or cross-device sync (Root-PRD.md §13). PDF Toolkit's MVP is local-first and does not require this.

When needed: Node.js + TypeScript is the primary choice, FastAPI + Python for AI/ML-heavy services (Root-PRD.md §13, §37). AI provider keys live only here, never in a mobile app (Root-PRD.md §26, §37).
