// Color tokens for light/dark theme modes (Root-PRD.md §9).
// PDF Toolkit's brand color is indigo blue; other apps in the ecosystem define their own
// brand color while reusing this same token shape (Root-PRD.md §8). Screens must consume
// these tokens via `useTheme()` — never hardcode hex values in screens/components.

export interface ColorTokens {
  // Brand
  primary: string;
  primaryVariant: string;
  onPrimary: string;

  // Surfaces
  background: string;
  surface: string;
  surfaceVariant: string;
  overlay: string;

  // Text
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  onSurfaceVariant: string;

  // Borders / dividers
  border: string;
  divider: string;

  // Feedback
  success: string;
  warning: string;
  error: string;
  info: string;

  // Interactive states
  ripple: string;
  disabled: string;
  disabledBackground: string;

  // Misc
  skeleton: string;
  shadow: string;
}

const brand = {
  indigo: '#3D5CFF',
  indigoDark: '#7C93FF',
} as const;

const light: ColorTokens = {
  primary: brand.indigo,
  primaryVariant: '#2A44D6',
  onPrimary: '#FFFFFF',

  background: '#F7F8FB',
  surface: '#FFFFFF',
  surfaceVariant: '#EEF0F6',
  overlay: 'rgba(17, 20, 28, 0.5)',

  textPrimary: '#12141C',
  textSecondary: '#5B6072',
  textDisabled: '#9AA0B2',
  onSurfaceVariant: '#40465C',

  border: '#E1E3EC',
  divider: '#E9EAF2',

  success: '#1F9254',
  warning: '#B5730B',
  error: '#D93A3A',
  info: '#2E7BD6',

  ripple: 'rgba(61, 92, 255, 0.12)',
  disabled: '#B9BDCB',
  disabledBackground: '#EDEEF4',

  skeleton: '#E4E6EF',
  shadow: '#0B0D14',
};

const dark: ColorTokens = {
  primary: brand.indigoDark,
  primaryVariant: '#9AACFF',
  onPrimary: '#0B0F2B',

  background: '#0E1016',
  surface: '#171A24',
  surfaceVariant: '#1F2330',
  overlay: 'rgba(0, 0, 0, 0.6)',

  textPrimary: '#F2F3F8',
  textSecondary: '#A6ABBD',
  textDisabled: '#5C6178',
  onSurfaceVariant: '#C4C8D6',

  border: '#2A2E3C',
  divider: '#242835',

  success: '#3FCC85',
  warning: '#E0A63E',
  error: '#F0645F',
  info: '#5FA4E8',

  ripple: 'rgba(124, 147, 255, 0.16)',
  disabled: '#454A5C',
  disabledBackground: '#1B1E29',

  skeleton: '#232734',
  shadow: '#000000',
};

export const colors = { light, dark } as const;

export type ThemeMode = keyof typeof colors;
