import { getFileBaseName, sanitizeFileNameSegment } from '@mobile-utility-platform/utilities';

// Predictable output naming (PRD.md §26 / §18). Pure function — no filesystem access — so
// it's directly unit-testable without mocking native modules.
export type FileOperation =
  | 'images_to_pdf'
  | 'merged_pdf'
  | 'compressed_document'
  | 'split_pages'
  | 'rotated_pdf'
  | 'pdf_to_image';

export interface GenerateOutputFileNameOptions {
  operation: FileOperation;
  extension: string;
  /** Original source file name, preserved where practical (PRD.md §26). */
  originalName?: string;
  /** Required for 'split_pages', e.g. "1-5" (PRD.md §18). */
  pageRange?: string;
  date?: Date;
}

function formatDateStamp(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

export function generateOutputFileName(options: GenerateOutputFileNameOptions): string {
  const { operation, extension, originalName, pageRange, date = new Date() } = options;
  const stamp = formatDateStamp(date);
  const baseName = originalName ? sanitizeFileNameSegment(getFileBaseName(originalName)) : null;

  if (operation === 'split_pages') {
    const range = pageRange ?? 'selection';
    return baseName
      ? `${baseName}_pages_${range}.${extension}`
      : `split_pages_${range}_${stamp}.${extension}`;
  }

  return baseName ? `${baseName}_${operation}_${stamp}.${extension}` : `${operation}_${stamp}.${extension}`;
}
