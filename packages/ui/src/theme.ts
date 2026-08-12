import { createContext, useContext } from 'react';
import type { TextStyle, ViewStyle } from 'react-native';

/**
 * Theme contract shared components render against. Each app owns its own color/typography
 * values (Root-PRD.md §8: shared interaction patterns, per-app branding) and wires them into
 * a <UiThemeProvider> — see apps/pdf-toolkit/src/theme/ThemeProvider.tsx for the reference
 * implementation. This package never hardcodes brand colors itself.
 */
export interface UiColors {
  primary: string;
  onPrimary: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  textPrimary: string;
  textSecondary: string;
  textDisabled: string;
  border: string;
  disabled: string;
  disabledBackground: string;
  error: string;
  success: string;
  ripple: string;
}

export interface UiTypography {
  h3: TextStyle;
  body: TextStyle;
  bodySmall: TextStyle;
  button: TextStyle;
  label: TextStyle;
}

export interface UiSpacing {
  none: number;
  xxs: number;
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}

export interface UiRadius {
  none: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  pill: number;
}

export interface UiShadows {
  none: ViewStyle;
  sm: ViewStyle;
  md: ViewStyle;
  lg: ViewStyle;
}

export interface UiTheme {
  colors: UiColors;
  typography: UiTypography;
  spacing: UiSpacing;
  radius: UiRadius;
  shadows: UiShadows;
}

const UiThemeContext = createContext<UiTheme | undefined>(undefined);

export const UiThemeProvider = UiThemeContext.Provider;

export function useUiTheme(): UiTheme {
  const ctx = useContext(UiThemeContext);
  if (!ctx) {
    throw new Error(
      'useUiTheme() must be called within a <UiThemeProvider>. Each app supplies this — see ' +
        "apps/pdf-toolkit/src/theme/ThemeProvider.tsx.",
    );
  }
  return ctx;
}
