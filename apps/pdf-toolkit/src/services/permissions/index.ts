import { checkPermission, requestPermission, type PermissionResult } from '@mobile-utility-platform/permissions';

// Contextual permission helpers (PRD.md §29) — call these only at the point of use (e.g.
// right before invoking the image picker), never during onboarding.
export async function ensureMediaLibraryAccess(): Promise<PermissionResult> {
  const status = await checkPermission('mediaLibrary');
  if (status === 'granted') {
    return status;
  }
  return requestPermission('mediaLibrary');
}

export { checkPermission, requestPermission };
export type { PermissionResult };
