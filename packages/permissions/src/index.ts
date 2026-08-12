/**
 * Permission request helpers. Permissions must be requested contextually, at the point of
 * use (e.g. request file access only when the user picks a file; camera only when a scanner
 * feature opens) — never upfront during onboarding. See Root-PRD.md §25.
 *
 * TODO: implement typed wrappers per permission (camera, file/media, storage, ...) that
 * return a consistent granted/denied/blocked result feature code can branch on.
 */
export {};
