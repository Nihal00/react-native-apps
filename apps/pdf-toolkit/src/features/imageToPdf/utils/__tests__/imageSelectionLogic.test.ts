import { partitionSupportedImages, reorderImages } from '../imageSelectionLogic';
import type { PickedDocument } from '../../../../services/filePicker';

function doc(mimeType: string | null): PickedDocument {
  return { uri: 'file:///x.jpg', name: 'x.jpg', size: 100, mimeType };
}

describe('partitionSupportedImages (PRD.md §13)', () => {
  it('accepts supported image mime types', () => {
    const result = partitionSupportedImages([doc('image/jpeg'), doc('image/png'), doc('image/webp')]);
    expect(result.accepted).toHaveLength(3);
    expect(result.rejectedCount).toBe(0);
  });

  it('rejects unsupported mime types and reports how many were rejected', () => {
    const result = partitionSupportedImages([doc('image/jpeg'), doc('application/pdf'), doc('text/plain')]);
    expect(result.accepted).toHaveLength(1);
    expect(result.rejectedCount).toBe(2);
  });

  it('accepts a missing mime type rather than rejecting it', () => {
    const result = partitionSupportedImages([doc(null)]);
    expect(result.accepted).toHaveLength(1);
    expect(result.rejectedCount).toBe(0);
  });
});

describe('reorderImages (PRD.md §13 reordering)', () => {
  const images = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

  it('swaps an item with its predecessor when moving up', () => {
    const result = reorderImages(images, 'b', 'up');
    expect(result.map(i => i.id)).toEqual(['b', 'a', 'c']);
  });

  it('swaps an item with its successor when moving down', () => {
    const result = reorderImages(images, 'b', 'down');
    expect(result.map(i => i.id)).toEqual(['a', 'c', 'b']);
  });

  it('is a no-op when the first item tries to move up', () => {
    const result = reorderImages(images, 'a', 'up');
    expect(result).toBe(images);
  });

  it('is a no-op when the last item tries to move down', () => {
    const result = reorderImages(images, 'c', 'down');
    expect(result).toBe(images);
  });

  it('is a no-op for an unknown id', () => {
    const result = reorderImages(images, 'missing', 'up');
    expect(result).toBe(images);
  });
});
