import { generateOutputFileName } from '../fileNaming';

const FIXED_DATE = new Date(2026, 7, 12); // 2026-08-12

describe('generateOutputFileName', () => {
  it('uses the generic operation_date pattern with no original name (PRD.md §26)', () => {
    expect(generateOutputFileName({ operation: 'images_to_pdf', extension: 'pdf', date: FIXED_DATE })).toBe(
      'images_to_pdf_20260812.pdf',
    );
  });

  it('preserves the original file name when provided (PRD.md §26)', () => {
    expect(
      generateOutputFileName({
        operation: 'compressed_document',
        extension: 'pdf',
        originalName: 'Resume.pdf',
        date: FIXED_DATE,
      }),
    ).toBe('Resume_compressed_document_20260812.pdf');
  });

  it('builds split output from page range + original name (PRD.md §18)', () => {
    expect(
      generateOutputFileName({
        operation: 'split_pages',
        extension: 'pdf',
        originalName: 'original-document.pdf',
        pageRange: '1-5',
      }),
    ).toBe('original-document_pages_1-5.pdf');
  });

  it('falls back to the generic split pattern without an original name (PRD.md §26)', () => {
    expect(
      generateOutputFileName({ operation: 'split_pages', extension: 'pdf', pageRange: '1-5', date: FIXED_DATE }),
    ).toBe('split_pages_1-5_20260812.pdf');
  });

  it('sanitizes unsafe characters from the original name', () => {
    expect(
      generateOutputFileName({
        operation: 'rotated_pdf',
        extension: 'pdf',
        originalName: 'Q1/Q2 Report?.pdf',
        date: FIXED_DATE,
      }),
    ).toBe('Q1-Q2 Report-_rotated_pdf_20260812.pdf');
  });
});
