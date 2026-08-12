import { Platform } from 'react-native';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

/**
 * Permission request helpers. Permissions must be requested contextually, at the point of
 * use (e.g. request file access only when the user picks a file; camera only when a scanner
 * feature opens) — never upfront during onboarding. See Root-PRD.md §25.
 *
 * Callers branch on this consistent granted/denied/blocked/unavailable result rather than
 * handling react-native-permissions' native constants directly.
 */
export type PermissionResult = 'granted' | 'denied' | 'blocked' | 'unavailable';

export type PermissionKind = 'mediaLibrary' | 'camera';

function resolvePlatformPermission(kind: PermissionKind) {
  if (Platform.OS === 'android') {
    switch (kind) {
      case 'mediaLibrary':
        // Android 13+ (API 33) split READ_EXTERNAL_STORAGE into per-media-type permissions;
        // older versions still use the broader READ_EXTERNAL_STORAGE grant.
        return Number(Platform.Version) >= 33
          ? PERMISSIONS.ANDROID.READ_MEDIA_IMAGES
          : PERMISSIONS.ANDROID.READ_EXTERNAL_STORAGE;
      case 'camera':
        return PERMISSIONS.ANDROID.CAMERA;
    }
  }

  if (Platform.OS === 'ios') {
    switch (kind) {
      case 'mediaLibrary':
        return PERMISSIONS.IOS.PHOTO_LIBRARY;
      case 'camera':
        return PERMISSIONS.IOS.CAMERA;
    }
  }

  return undefined;
}

function toPermissionResult(status: string): PermissionResult {
  switch (status) {
    case RESULTS.GRANTED:
    case RESULTS.LIMITED:
      return 'granted';
    case RESULTS.BLOCKED:
      return 'blocked';
    case RESULTS.DENIED:
      return 'denied';
    default:
      return 'unavailable';
  }
}

/** Checks current status without prompting the user. */
export async function checkPermission(kind: PermissionKind): Promise<PermissionResult> {
  const permission = resolvePlatformPermission(kind);
  if (!permission) {
    return 'unavailable';
  }
  const status = await check(permission);
  return toPermissionResult(status);
}

/** Prompts the user if not already determined. Call this only at the point of use (§25). */
export async function requestPermission(kind: PermissionKind): Promise<PermissionResult> {
  const permission = resolvePlatformPermission(kind);
  if (!permission) {
    return 'unavailable';
  }
  const status = await request(permission);
  return toPermissionResult(status);
}
