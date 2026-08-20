// PRD.md §12-14 Image → PDF. A picked image plus the local identity needed for list rendering,
// removal and reordering (react-native-image-picker/document-picker results don't carry a
// stable id of their own).
export interface SelectedImage {
  id: string;
  uri: string;
  name: string;
  size: number | null;
  mimeType: string | null;
}
