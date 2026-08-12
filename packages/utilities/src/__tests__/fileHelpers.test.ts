import {
  formatFileSize,
  getFileBaseName,
  getFileExtension,
  isPdfMimeType,
  isSupportedImageMimeType,
  sanitizeFileNameSegment,
} from '../fileHelpers';

describe('formatFileSize', () => {
  it('formats sub-kilobyte sizes in bytes', () => {
    expect(formatFileSize(512)).toBe('512 B');
  });

  it('formats kilobytes', () => {
    expect(formatFileSize(2048)).toBe('2.0 KB');
  });

  it('formats megabytes with one decimal under 10 (PRD.md §24 example: 3.2 MB → 1.4 MB)', () => {
    expect(formatFileSize(1_468_006)).toBe('1.4 MB');
  });

  it('drops the decimal at/over 10 units', () => {
    expect(formatFileSize(15 * 1024 * 1024)).toBe('15 MB');
  });

  it('never returns a negative or NaN size', () => {
    expect(formatFileSize(0)).toBe('0 B');
    expect(formatFileSize(-5)).toBe('0 B');
    expect(formatFileSize(NaN)).toBe('0 B');
  });
});

describe('getFileExtension', () => {
  it('lowercases and strips the leading dot', () => {
    expect(getFileExtension('Resume.PDF')).toBe('pdf');
  });

  it('uses the last extension for multi-dot names', () => {
    expect(getFileExtension('archive.tar.gz')).toBe('gz');
  });

  it('returns empty string when there is no extension', () => {
    expect(getFileExtension('noext')).toBe('');
  });
});

describe('getFileBaseName', () => {
  it('strips a known extension', () => {
    expect(getFileBaseName('Resume.pdf')).toBe('Resume');
  });

  it('returns the input unchanged when there is no extension', () => {
    expect(getFileBaseName('noext')).toBe('noext');
  });
});

describe('sanitizeFileNameSegment', () => {
  it('replaces filesystem-unsafe characters', () => {
    expect(sanitizeFileNameSegment('My/Doc:Name?')).toBe('My-Doc-Name-');
  });

  it('trims surrounding whitespace', () => {
    expect(sanitizeFileNameSegment('  spaced name  ')).toBe('spaced name');
  });
});

describe('isPdfMimeType / isSupportedImageMimeType', () => {
  it('accepts application/pdf case-insensitively', () => {
    expect(isPdfMimeType('application/pdf')).toBe(true);
    expect(isPdfMimeType('APPLICATION/PDF')).toBe(true);
  });

  it('rejects non-pdf/null mime types', () => {
    expect(isPdfMimeType('image/png')).toBe(false);
    expect(isPdfMimeType(null)).toBe(false);
  });

  it('accepts the supported image formats (PRD.md §13)', () => {
    expect(isSupportedImageMimeType('image/jpeg')).toBe(true);
    expect(isSupportedImageMimeType('image/png')).toBe(true);
    expect(isSupportedImageMimeType('image/webp')).toBe(true);
  });

  it('rejects unsupported image formats', () => {
    expect(isSupportedImageMimeType('image/gif')).toBe(false);
  });
});
