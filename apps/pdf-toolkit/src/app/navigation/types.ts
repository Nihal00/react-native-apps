import type { SelectedImage } from '../../features/imageToPdf/types';

// Root navigation param list (Root-PRD.md §10). Extend this as feature milestones add real
// screens in place of the ComingSoon placeholder (Milestones 3-8 in PRD.md §70).
export type RootStackParamList = {
  Splash: undefined;
  Home: undefined;
  History: undefined;
  Settings: undefined;
  ComingSoon: { title: string };
  // Milestone 3 — Image → PDF (PRD.md §12-14). Selection+reorder+preview share one screen
  // (PRD.md §60 explicitly allows collapsing steps into "reusable flows"); settings and the
  // success screen are separate so processing state doesn't leak back into the picker.
  ImageToPdfSelect: undefined;
  ImageToPdfSettings: { images: SelectedImage[] };
  ImageToPdfSuccess: { fileName: string; filePath: string; sizeBytes: number };
};
