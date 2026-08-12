import {
  pickImages,
  pickPdfDocuments,
  pickSinglePdfDocument,
  type PickedDocument,
} from '@mobile-utility-platform/ui';
import { ensureMediaLibraryAccess } from '../permissions';
import { translate } from '../../utils/i18n';

/**
 * Thin app-level wrapper (Root-PRD.md §6) — the picker implementations themselves live in
 * @mobile-utility-platform/ui (Root-PRD.md §7.1: File picker / Image picker are shared UI
 * System components). PDF Toolkit-specific policy — permission pre-checks, error translation
 * to human-readable text (PRD.md §34) — goes here.
 */
export { pickPdfDocuments, pickSinglePdfDocument };
export type { PickedDocument };

export interface PickImagesOutcome {
  images: PickedDocument[];
  /** Human-readable reason images couldn't be picked, or null on success/cancellation. */
  errorMessage: string | null;
}

export async function pickImagesForConversion(
  options: { selectionLimit?: number } = {},
): Promise<PickImagesOutcome> {
  const permission = await ensureMediaLibraryAccess();
  if (permission === 'blocked' || permission === 'denied') {
    return { images: [], errorMessage: translate('filePicker.mediaPermissionDenied') };
  }

  const result = await pickImages(options);
  if (result.permissionDenied) {
    return { images: [], errorMessage: translate('filePicker.mediaPermissionDenied') };
  }
  return { images: result.images, errorMessage: null };
}
