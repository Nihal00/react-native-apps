import { Platform, type ViewStyle } from 'react-native';
import type { ColorTokens } from './colors';

// Elevation/shadow presets (Root-PRD.md §9). Android uses `elevation`, iOS uses the
// shadow* properties — both are provided together so components stay cross-platform.
export type ShadowLevel = 'none' | 'sm' | 'md' | 'lg';

const elevationByLevel: Record<ShadowLevel, number> = {
  none: 0,
  sm: 2,
  md: 6,
  lg: 12,
};

const iosShadowByLevel: Record<ShadowLevel, { opacity: number; radius: number; offsetY: number }> = {
  none: { opacity: 0, radius: 0, offsetY: 0 },
  sm: { opacity: 0.08, radius: 4, offsetY: 1 },
  md: { opacity: 0.12, radius: 10, offsetY: 4 },
  lg: { opacity: 0.16, radius: 20, offsetY: 8 },
};

export function createShadows(colors: ColorTokens): Record<ShadowLevel, ViewStyle> {
  const shadows = {} as Record<ShadowLevel, ViewStyle>;

  (Object.keys(elevationByLevel) as ShadowLevel[]).forEach(level => {
    const ios = iosShadowByLevel[level];
    shadows[level] = Platform.select<ViewStyle>({
      android: { elevation: elevationByLevel[level] },
      ios: {
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: ios.offsetY },
        shadowOpacity: ios.opacity,
        shadowRadius: ios.radius,
      },
      default: {},
    }) as ViewStyle;
  });

  return shadows;
}
