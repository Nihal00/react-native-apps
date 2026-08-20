import {
  DocumentDirectoryPath,
  TemporaryDirectoryPath,
  copyFile as rnfsCopyFile,
  exists as rnfsExists,
  mkdir as rnfsMkdir,
  moveFile as rnfsMoveFile,
  readDir as rnfsReadDir,
  readFile as rnfsReadFile,
  stat as rnfsStat,
  unlink as rnfsUnlink,
  writeFile as rnfsWriteFile,
} from '@dr.pogodin/react-native-fs';

/**
 * File-system service (Root-PRD.md §25 File Storage, §35/§36 large-file handling, §52
 * Temporary File Policy). Distinguishes temporary/output/documents directories per app, all
 * app-controlled (no storage permission needed to read/write them).
 *
 * `namespace` scopes every app to its own subtree so multiple apps sharing this package never
 * collide (e.g. "pdf-toolkit").
 */
export interface FileSystemService {
  documentsDir: string;
  tempDir: string;
  outputDir: string;
  ensureDirectories(): Promise<void>;
  copyFile(source: string, destination: string): Promise<void>;
  moveFile(source: string, destination: string): Promise<void>;
  deleteFile(path: string): Promise<void>;
  fileExists(path: string): Promise<boolean>;
  getFileSize(path: string): Promise<number>;
  /** Base64-encoded contents — the interchange format processing code (e.g. pdf-lib) expects,
   *  since RN has no ArrayBuffer/Blob file I/O. */
  readFile(path: string): Promise<string>;
  /** Writes base64-encoded content, e.g. a generated PDF's bytes. */
  writeFile(path: string, base64Data: string): Promise<void>;
  /** §52 — removes everything in tempDir; called at startup and after processing succeeds/fails. */
  cleanTemporaryDirectory(): Promise<void>;
}

export function createFileSystem(namespace: string): FileSystemService {
  const root = `${DocumentDirectoryPath}/${namespace}`;
  const documentsDir = root;
  const tempDir = `${root}/tmp`;
  const outputDir = `${root}/output`;

  async function ensureDirectories(): Promise<void> {
    await rnfsMkdir(tempDir);
    await rnfsMkdir(outputDir);
  }

  async function cleanTemporaryDirectory(): Promise<void> {
    const dirExists = await rnfsExists(tempDir);
    if (!dirExists) {
      return;
    }
    const entries = await rnfsReadDir(tempDir);
    await Promise.all(
      entries.map(entry =>
        rnfsUnlink(entry.path).catch(() => {
          // Best-effort cleanup — a locked/already-gone file shouldn't block startup (§36).
        }),
      ),
    );
  }

  return {
    documentsDir,
    tempDir,
    outputDir,
    ensureDirectories,
    copyFile: (source, destination) => rnfsCopyFile(source, destination),
    moveFile: (source, destination) => rnfsMoveFile(source, destination),
    deleteFile: (path) => rnfsUnlink(path),
    fileExists: (path) => rnfsExists(path),
    getFileSize: async path => (await rnfsStat(path)).size,
    readFile: (path) => rnfsReadFile(path, 'base64'),
    writeFile: (path, base64Data) => rnfsWriteFile(path, base64Data, 'base64'),
    cleanTemporaryDirectory,
  };
}

/** Unique-enough id for temp/output file names and FileMetadata records — no extra dependency needed. */
export function generateFileId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

// Bare exports used by TemporaryDirectoryPath consumers that need the raw OS temp dir rather
// than the namespaced app tempDir above (e.g. picker libraries write here before the app
// copies the result into its own tempDir).
export { TemporaryDirectoryPath };
