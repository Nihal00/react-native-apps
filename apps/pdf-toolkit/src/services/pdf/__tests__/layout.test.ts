import { resolveImageDrawRect, resolveMarginPoints, resolvePageSizePoints } from '../layout';

describe('resolvePageSizePoints (PRD.md §14)', () => {
  it('defaults to A4 portrait for a portrait image with orientation "auto"', () => {
    const size = resolvePageSizePoints('a4', 'auto', { width: 800, height: 1200 });
    expect(size.width).toBeLessThan(size.height);
    expect(size).toEqual({ width: 595.28, height: 841.89 });
  });

  it('switches to landscape for a wide image with orientation "auto"', () => {
    const size = resolvePageSizePoints('a4', 'auto', { width: 1200, height: 800 });
    expect(size.width).toBeGreaterThan(size.height);
  });

  it('forces landscape regardless of image shape when explicitly requested', () => {
    const size = resolvePageSizePoints('a4', 'landscape', { width: 800, height: 1200 });
    expect(size.width).toBeGreaterThan(size.height);
  });

  it('forces portrait regardless of image shape when explicitly requested', () => {
    const size = resolvePageSizePoints('a4', 'portrait', { width: 1200, height: 800 });
    expect(size.width).toBeLessThan(size.height);
  });

  it('matches the image aspect ratio 1:1 for "fitToImage"', () => {
    const size = resolvePageSizePoints('fitToImage', 'auto', { width: 1500, height: 1000 });
    expect(size).toEqual({ width: 1500, height: 1000 });
  });

  it('uses Letter dimensions when selected', () => {
    const size = resolvePageSizePoints('letter', 'portrait', { width: 800, height: 1200 });
    expect(size).toEqual({ width: 612, height: 792 });
  });
});

describe('resolveMarginPoints (PRD.md §14)', () => {
  it('maps each margin option to a fixed point value', () => {
    expect(resolveMarginPoints('none')).toBe(0);
    expect(resolveMarginPoints('small')).toBe(18);
    expect(resolveMarginPoints('medium')).toBe(36);
    expect(resolveMarginPoints('large')).toBe(54);
  });
});

describe('resolveImageDrawRect (PRD.md §14 Image Fit)', () => {
  const page = { width: 595.28, height: 841.89 }; // A4 portrait, points

  it('"fit" letterboxes a wide image inside the drawable area, centered horizontally', () => {
    const rect = resolveImageDrawRect(page, { width: 2000, height: 1000 }, 'small', 'fit');
    const drawableWidth = page.width - 18 * 2;
    expect(rect.width).toBeCloseTo(drawableWidth, 1);
    expect(rect.height).toBeLessThan(page.height - 18 * 2);
    expect(rect.x).toBeCloseTo(18, 1);
  });

  it('"fill" covers the full drawable area, cropping the overflow', () => {
    const rect = resolveImageDrawRect(page, { width: 2000, height: 1000 }, 'small', 'fill');
    const drawableHeight = page.height - 18 * 2;
    expect(rect.height).toBeCloseTo(drawableHeight, 1);
    expect(rect.width).toBeGreaterThan(page.width - 18 * 2);
  });

  it('uses zero margin for "none", bounding a square image only by the page', () => {
    const rect = resolveImageDrawRect(page, { width: 1000, height: 1000 }, 'none', 'fit');
    expect(rect.width).toBeCloseTo(page.width, 1);
    expect(rect.x).toBeCloseTo(0, 5);
  });

  it('centers the drawn image within the page', () => {
    const rect = resolveImageDrawRect(page, { width: 1000, height: 1000 }, 'none', 'fit');
    expect(rect.y).toBeCloseTo((page.height - rect.height) / 2, 5);
  });
});
