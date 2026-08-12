import type { KeyValueStore } from './kv';

/**
 * File metadata (PRD.md §24-25): "History should store metadata rather than unnecessarily
 * duplicating large files." This store is the generic persistence layer for that metadata;
 * the History *feature* (list/open/share/delete UI) is Milestone 8 — this just makes sure
 * every file-producing operation from here on has somewhere durable to record itself.
 */
export interface FileMetadata {
  id: string;
  fileName: string;
  filePath: string;
  operation: string;
  sizeBytes: number;
  /** ISO 8601 timestamp. */
  createdAt: string;
  sourceFileNames?: string[];
}

export interface FileMetadataStore {
  list(): Promise<FileMetadata[]>;
  add(entry: FileMetadata): Promise<void>;
  remove(id: string): Promise<void>;
  clear(): Promise<void>;
}

const STORAGE_KEY = 'fileMetadata.v1';

export function createFileMetadataStore(kv: KeyValueStore): FileMetadataStore {
  async function list(): Promise<FileMetadata[]> {
    return (await kv.getItem<FileMetadata[]>(STORAGE_KEY)) ?? [];
  }

  return {
    list,
    async add(entry: FileMetadata): Promise<void> {
      const current = await list();
      await kv.setItem(STORAGE_KEY, [entry, ...current]);
    },
    async remove(id: string): Promise<void> {
      const current = await list();
      await kv.setItem(
        STORAGE_KEY,
        current.filter(item => item.id !== id),
      );
    },
    async clear(): Promise<void> {
      await kv.removeItem(STORAGE_KEY);
    },
  };
}
