import {
  createAsyncStorageKeyValueStore,
  createFileMetadataStore,
  createFileSystem,
  generateFileId,
  generateOutputFileName,
  shareFile,
  type FileMetadata,
  type FileOperation,
} from '@mobile-utility-platform/storage';

/**
 * App-scoped instances of the shared storage/file-system primitives (Root-PRD.md §6:
 * services/ are thin wrappers over packages/*). "pdf-toolkit" namespaces this app's
 * directories so other apps sharing the package never collide.
 */
export const fileSystem = createFileSystem('pdf-toolkit');

const keyValueStore = createAsyncStorageKeyValueStore();
export const fileMetadataStore = createFileMetadataStore(keyValueStore);

export { generateFileId, generateOutputFileName, shareFile };
export type { FileMetadata, FileOperation };
