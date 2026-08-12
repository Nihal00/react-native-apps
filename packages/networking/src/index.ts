/**
 * Shared networking client for apps that need a backend (not every app does — see
 * Root-PRD.md §13). HTTPS only, no API secrets embedded in the mobile app, and no AI
 * provider keys ever called directly from here (§26, §37: Mobile App → Backend API →
 * AI Service → AI Provider).
 *
 * TODO: implement a typed HTTP client (base URL from AppConfig, auth token attachment,
 * error normalization) once the first app requires backend calls.
 */
export {};
