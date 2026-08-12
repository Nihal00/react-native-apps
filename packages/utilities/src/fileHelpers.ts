/**
 * File size/type helpers with no product-specific logic (Root-PRD.md §30 — explicitly called
 * out as an example of what belongs in packages/utilities). Pure functions only — no
 * react-native or filesystem APIs here; see @mobile-utility-platform/storage for those.
 */

const SIZE_UNITS = ['B', 'KB', 'MB', 'GB'] as const;

/** e.g. formatFileSize(1_468_006) -> "1.4 MB" (PDF Toolkit PRD §19-20 before/after size display). */
export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return '0 B';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  let value = bytes;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < SIZE_UNITS.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }
  const precision = value < 10 && unitIndex > 0 ? 1 : 0;
  return `${value.toFixed(precision)} ${SIZE_UNITS[unitIndex]}`;
}

/** e.g. getFileExtension("Resume.PDF") -> "pdf" (lowercased, no leading dot). */
export function getFileExtension(fileName: string): string {
  const match = /\.([a-zA-Z0-9]+)$/.exec(fileName);
  return match?.[1] ? match[1].toLowerCase() : '';
}

/** Strips the extension: "Resume.pdf" -> "Resume". */
export function getFileBaseName(fileName: string): string {
  const extension = getFileExtension(fileName);
  return extension ? fileName.slice(0, -(extension.length + 1)) : fileName;
}

/**
 * Removes characters that are unsafe in a filename across Android/iOS filesystems, so
 * user-supplied or original names can be safely reused in generated output names (PRD §26).
 */
export function sanitizeFileNameSegment(input: string): string {
  return input
    .replace(/[/\\?%*:|"<>]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

const PDF_MIME_TYPES = ['application/pdf'];
const IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function isPdfMimeType(mimeType: string | null | undefined): boolean {
  return !!mimeType && PDF_MIME_TYPES.includes(mimeType.toLowerCase());
}

export function isSupportedImageMimeType(mimeType: string | null | undefined): boolean {
  return !!mimeType && IMAGE_MIME_TYPES.includes(mimeType.toLowerCase());
}
