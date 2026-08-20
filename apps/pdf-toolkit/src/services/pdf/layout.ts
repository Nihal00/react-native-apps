import { PageSizes } from 'pdf-lib';

/**
 * Pure page-layout math for Image → PDF (PRD.md §14 Image-to-PDF Settings). No filesystem or
 * native-module access here — kept separate from imageToPdf.ts so it's directly unit-testable,
 * following the same split already used in @mobile-utility-platform/storage's fileNaming.ts.
 */
export type PageSizeOption = 'a4' | 'letter' | 'fitToImage';
export type Orientation = 'auto' | 'portrait' | 'landscape';
export type ImageFit = 'fit' | 'fill';
export type MarginOption = 'none' | 'small' | 'medium' | 'large';
export type QualityOption = 'low' | 'medium' | 'high';

export interface ImageToPdfSettings {
  pageSize: PageSizeOption;
  orientation: Orientation;
  imageFit: ImageFit;
  margin: MarginOption;
  quality: QualityOption;
}

// PRD.md §14 defaults: "Page Size: A4, Orientation: Auto, Margin: Small, Quality: Medium/High".
// 'high' is picked over 'medium' since the primary MVP use case (photographing notes/documents,
// PRD.md §7 Persona 1) favors legibility; the user can still choose Medium for a smaller file.
export const DEFAULT_IMAGE_TO_PDF_SETTINGS: ImageToPdfSettings = {
  pageSize: 'a4',
  orientation: 'auto',
  imageFit: 'fit',
  margin: 'small',
  quality: 'high',
};

const MARGIN_POINTS: Record<MarginOption, number> = {
  none: 0,
  small: 18, // 0.25in
  medium: 36, // 0.5in
  large: 54, // 0.75in
};

/**
 * pdf-lib embeds raw JPEG bytes as-is — it never recompresses them — so "Quality" has to act
 * *before* embedding, by capping resolution and re-encoding via the image resizer (imageToPdf.ts).
 * This is also the only place output size is actually controlled.
 */
export const QUALITY_PRESETS: Record<QualityOption, { maxDimension: number; resizeQuality: number }> = {
  low: { maxDimension: 1000, resizeQuality: 50 },
  medium: { maxDimension: 1600, resizeQuality: 75 },
  high: { maxDimension: 2200, resizeQuality: 90 },
};

export interface PixelSize {
  width: number;
  height: number;
}

export interface PointSize {
  width: number;
  height: number;
}

export interface DrawRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** PRD.md §14 Page Size + Orientation. 'fitToImage' ignores orientation — the page takes the
 *  image's own aspect ratio (1px == 1pt, safe given QUALITY_PRESETS caps the source resolution
 *  before this ever runs). */
export function resolvePageSizePoints(pageSize: PageSizeOption, orientation: Orientation, image: PixelSize): PointSize {
  if (pageSize === 'fitToImage') {
    return { width: image.width, height: image.height };
  }

  const [portraitWidth, portraitHeight] = pageSize === 'letter' ? PageSizes.Letter : PageSizes.A4;
  const isLandscape = orientation === 'landscape' || (orientation === 'auto' && image.width > image.height);

  return isLandscape
    ? { width: portraitHeight, height: portraitWidth }
    : { width: portraitWidth, height: portraitHeight };
}

export function resolveMarginPoints(margin: MarginOption): number {
  return MARGIN_POINTS[margin];
}

/** PRD.md §14 Image Fit. 'fit' (contain) letterboxes inside the margin box; 'fill' (cover) may
 *  bleed into the margin insets but never past the page edge — PDF viewers clip page content to
 *  the page's MediaBox, so no explicit clip path is needed here. Result is always centered. */
export function resolveImageDrawRect(page: PointSize, image: PixelSize, margin: MarginOption, fit: ImageFit): DrawRect {
  const marginPt = resolveMarginPoints(margin);
  const drawableWidth = Math.max(page.width - marginPt * 2, 1);
  const drawableHeight = Math.max(page.height - marginPt * 2, 1);

  const widthScale = drawableWidth / image.width;
  const heightScale = drawableHeight / image.height;
  const scale = fit === 'fill' ? Math.max(widthScale, heightScale) : Math.min(widthScale, heightScale);

  const drawnWidth = image.width * scale;
  const drawnHeight = image.height * scale;

  return {
    x: (page.width - drawnWidth) / 2,
    y: (page.height - drawnHeight) / 2,
    width: drawnWidth,
    height: drawnHeight,
  };
}
