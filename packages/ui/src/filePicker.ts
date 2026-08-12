import { errorCodes, isErrorWithCode, pick, types } from '@react-native-documents/picker';
import { launchImageLibrary, type Asset } from 'react-native-image-picker';

/**
 * File picker / Image picker (Root-PRD.md §7.1 Shared UI System). PDF Toolkit PRD §28 File
 * Picker + §13 Image Selection. User cancellation is normalized to an empty result rather
 * than thrown (PRD.md §68 — cancelling a picker is a normal outcome, not an error).
 */
export interface PickedDocument {
  uri: string;
  name: string;
  size: number | null;
  mimeType: string | null;
}

/** PDFs via the OS document picker (Storage Access Framework on Android — no permission needed). */
export async function pickPdfDocuments(
  options: { allowMultiSelection?: boolean } = {},
): Promise<PickedDocument[]> {
  try {
    const results = await pick({
      type: [types.pdf],
      allowMultiSelection: options.allowMultiSelection ?? false,
    });
    return results.map(result => ({
      uri: result.uri,
      name: result.name ?? 'document.pdf',
      size: result.size,
      mimeType: result.type,
    }));
  } catch (error) {
    if (isErrorWithCode(error) && error.code === errorCodes.OPERATION_CANCELED) {
      return [];
    }
    throw error;
  }
}

export async function pickSinglePdfDocument(): Promise<PickedDocument | null> {
  const [document] = await pickPdfDocuments({ allowMultiSelection: false });
  return document ?? null;
}

export interface PickImagesResult {
  images: PickedDocument[];
  /** True when the OS denied gallery access outright — most versions handle the permission
   *  prompt internally, so callers only need to react to this as a fallback. */
  permissionDenied: boolean;
}

/** Device gallery, multiple selection, JPG/PNG/WebP (whatever the OS gallery exposes). */
export async function pickImages(options: { selectionLimit?: number } = {}): Promise<PickImagesResult> {
  const response = await launchImageLibrary({
    mediaType: 'photo',
    selectionLimit: options.selectionLimit ?? 0, // 0 = unlimited
  });

  if (response.didCancel) {
    return { images: [], permissionDenied: false };
  }
  if (response.errorCode === 'permission') {
    return { images: [], permissionDenied: true };
  }

  const assets = response.assets ?? [];
  return {
    permissionDenied: false,
    images: assets
      .filter((asset): asset is Asset & { uri: string } => !!asset.uri)
      .map(asset => ({
        uri: asset.uri as string,
        name: asset.fileName ?? 'image',
        size: asset.fileSize ?? null,
        mimeType: asset.type ?? null,
      })),
  };
}
