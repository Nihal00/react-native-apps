/**
 * Local-first storage abstraction (candidates: MMKV, SQLite, AsyncStorage — chosen per use
 * case). Used for user preferences, recent files, app settings, history, onboarding state,
 * feature configuration, and cached data. See Root-PRD.md §12.
 *
 * TODO: implement a typed key-value / structured storage API. Sensitive data must not be
 * stored insecurely (§12, §26) — use secure storage for tokens/credentials, not this.
 */
export {};
