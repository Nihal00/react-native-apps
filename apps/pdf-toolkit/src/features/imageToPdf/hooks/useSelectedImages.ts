import { useCallback, useState } from 'react';
import { generateFileId } from '../../../services/storage';
import type { PickedDocument } from '../../../services/filePicker';
import type { SelectedImage } from '../types';
import { partitionSupportedImages, reorderImages } from '../utils/imageSelectionLogic';

/** React-state glue around the pure logic in utils/imageSelectionLogic.ts. */
export function useSelectedImages() {
  const [images, setImages] = useState<SelectedImage[]>([]);

  const addImages = useCallback((docs: PickedDocument[]) => {
    const { accepted, rejectedCount } = partitionSupportedImages(docs);
    const newImages: SelectedImage[] = accepted.map(doc => ({
      id: generateFileId(),
      uri: doc.uri,
      name: doc.name,
      size: doc.size,
      mimeType: doc.mimeType,
    }));
    setImages(current => [...current, ...newImages]);
    return { addedCount: newImages.length, rejectedCount };
  }, []);

  const removeImage = useCallback((id: string) => {
    setImages(current => current.filter(img => img.id !== id));
  }, []);

  const moveImage = useCallback((id: string, direction: 'up' | 'down') => {
    setImages(current => reorderImages(current, id, direction));
  }, []);

  return { images, addImages, removeImage, moveImage };
}
