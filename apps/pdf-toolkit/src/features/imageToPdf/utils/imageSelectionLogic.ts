import { isSupportedImageMimeType } from '@mobile-utility-platform/utilities';
import type { PickedDocument } from '../../../services/filePicker';

export interface PartitionResult {
  accepted: PickedDocument[];
  rejectedCount: number;
}

/**
 * PRD.md §13 — "Unsupported formats must produce a clear error." Pure so it's directly
 * unit-testable, following the split already used in @mobile-utility-platform/storage's
 * fileNaming.ts. A missing mime type (some gallery pickers omit it) is treated as acceptable
 * rather than rejected outright — the image resizer step in imageToPdf.ts is the real backstop
 * for anything it still can't decode.
 */
export function partitionSupportedImages(docs: PickedDocument[]): PartitionResult {
  const accepted: PickedDocument[] = [];
  let rejectedCount = 0;

  for (const doc of docs) {
    if (doc.mimeType && !isSupportedImageMimeType(doc.mimeType)) {
      rejectedCount += 1;
      continue;
    }
    accepted.push(doc);
  }

  return { accepted, rejectedCount };
}

/**
 * PRD.md §13 reordering. Returns the same array reference for a no-op move (already at the
 * edge) so callers can skip re-rendering.
 */
export function reorderImages<T extends { id: string }>(images: T[], id: string, direction: 'up' | 'down'): T[] {
  const index = images.findIndex(img => img.id === id);
  if (index === -1) {
    return images;
  }

  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= images.length) {
    return images;
  }

  const next = [...images];
  const moved = next[index];
  const displaced = next[targetIndex];
  if (!moved || !displaced) {
    return images;
  }
  next[index] = displaced;
  next[targetIndex] = moved;
  return next;
}
