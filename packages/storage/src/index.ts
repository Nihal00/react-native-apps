/**
 * Local-first storage abstraction (Root-PRD.md §12): key-value storage, app-scoped file
 * system access, predictable file naming, file metadata persistence, and sharing. Sensitive
 * data (tokens/credentials) must not go through the key-value store here — it isn't secure
 * storage.
 */
export * from './kv';
export * from './fileSystem';
export * from './fileNaming';
export * from './fileMetadataStore';
export * from './share';
