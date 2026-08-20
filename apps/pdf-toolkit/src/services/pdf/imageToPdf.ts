import { PDFDocument } from 'pdf-lib';
import ImageResizer from '@bam.tech/react-native-image-resizer';
import { fileSystem, fileMetadataStore, generateFileId, generateOutputFileName } from '../storage';
import { translate } from '../../utils/i18n';
import {
  DEFAULT_IMAGE_TO_PDF_SETTINGS,
  QUALITY_PRESETS,
  resolveImageDrawRect,
  resolvePageSizePoints,
  type ImageToPdfSettings,
} from './layout';
import type { PickedDocument } from '../filePicker';

/**
 * Image → PDF (PRD.md §12-14) — the `createFromImages()` slice of the "PDF Service" the PRD
 * describes in §38/§40; merge/split/compress/etc. join this module's siblings under
 * services/pdf/ as later milestones build them out, forming one unified service over time
 * rather than each feature reaching into PDF-processing libraries directly.
 *
 * Assembly is pure JS via pdf-lib — no native module, so no linking risk and identical
 * behavior on Android/iOS. pdf-lib embeds raw image bytes without recompressing them, so the
 * "Quality" setting is enforced *before* embedding by @bam.tech/react-native-image-resizer,
 * which also normalizes every input format (including WebP, which pdf-lib itself can't embed)
 * to JPEG — see layout.ts's QUALITY_PRESETS.
 */
export interface ImageToPdfResult {
  id: string;
  fileName: string;
  filePath: string;
  sizeBytes: number;
  pageCount: number;
}

export async function createPdfFromImages(
  images: PickedDocument[],
  settings: ImageToPdfSettings = DEFAULT_IMAGE_TO_PDF_SETTINGS,
  onProgress?: (current: number, total: number) => void,
): Promise<ImageToPdfResult> {
  if (images.length === 0) {
    throw new Error(translate('imageToPdf.errorNoImages'));
  }

  await fileSystem.ensureDirectories();
  const preset = QUALITY_PRESETS[settings.quality];
  const pdfDoc = await PDFDocument.create();
  const tempFilePaths: string[] = [];

  try {
    for (const [index, image] of images.entries()) {
      let resizedPath: string;
      let pixelSize: { width: number; height: number };

      try {
        const resized = await ImageResizer.createResizedImage(
          image.uri,
          preset.maxDimension,
          preset.maxDimension,
          'JPEG',
          preset.resizeQuality,
          0,
          undefined,
          false,
          { mode: 'contain', onlyScaleDown: true },
        );
        // §52 — move the resizer's cache-dir output into our own app-controlled temp dir so
        // cleanup (below) and Splash's startup sweep both cover it.
        resizedPath = `${fileSystem.tempDir}/${generateFileId()}.jpg`;
        await fileSystem.moveFile(resized.path, resizedPath);
        pixelSize = { width: resized.width, height: resized.height };
      } catch {
        // Covers both a genuinely unsupported format and a corrupted/unreadable source image —
        // the resizer is the first thing to actually decode the file (PRD.md §13, §34).
        throw new Error(translate('imageToPdf.errorUnsupportedFormat', { name: image.name }));
      }
      tempFilePaths.push(resizedPath);

      let base64: string;
      try {
        base64 = await fileSystem.readFile(resizedPath);
      } catch {
        throw new Error(translate('imageToPdf.errorGeneric'));
      }

      const embeddedImage = await pdfDoc.embedJpg(base64);
      const pageSize = resolvePageSizePoints(settings.pageSize, settings.orientation, pixelSize);
      const page = pdfDoc.addPage([pageSize.width, pageSize.height]);
      const drawRect = resolveImageDrawRect(pageSize, pixelSize, settings.margin, settings.imageFit);
      page.drawImage(embeddedImage, drawRect);

      onProgress?.(index + 1, images.length);
    }

    const pdfBase64 = await pdfDoc.saveAsBase64();
    const fileName = generateOutputFileName({
      operation: 'images_to_pdf',
      extension: 'pdf',
      originalName: images.length === 1 ? images[0]?.name : undefined,
    });
    const filePath = `${fileSystem.outputDir}/${fileName}`;

    try {
      await fileSystem.writeFile(filePath, pdfBase64);
    } catch {
      throw new Error(translate('imageToPdf.errorStorage'));
    }

    const sizeBytes = await fileSystem.getFileSize(filePath);
    const id = generateFileId();
    await fileMetadataStore.add({
      id,
      fileName,
      filePath,
      operation: 'images_to_pdf',
      sizeBytes,
      createdAt: new Date().toISOString(),
      sourceFileNames: images.map(img => img.name),
    });

    return { id, fileName, filePath, sizeBytes, pageCount: images.length };
  } finally {
    // §52 — temp files removed whether processing succeeded or failed.
    await Promise.all(tempFilePaths.map(path => fileSystem.deleteFile(path).catch(() => {})));
  }
}
