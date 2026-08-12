import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme, type ViewStyle } from 'react-native';
import { UiThemeProvider } from '@mobile-utility-platform/ui';
import { colors, type ColorTokens, type ThemeMode } from './colors';
import { spacing, radius } from './spacing';
import { typography } from './typography';
import { createShadows, type ShadowLevel } from './shadows';

// Root-PRD.md §9: theme must support light/dark/system. 'system' follows the OS setting via
// useColorScheme(); explicitly picking 'light'/'dark' overrides it for the session.
export type ThemePreference = ThemeMode | 'system';

export interface Theme {
  /** Resolved mode actually being rendered ('system' is never exposed here). */
  mode: ThemeMode;
  preference: ThemePreference;
  colors: ColorTokens;
  typography: typeof typography;
  spacing: typeof spacing;
  radius: typeof radius;
  shadows: Record<ShadowLevel, ViewStyle>;
}

interface ThemeContextValue extends Theme {
  setPreference: (preference: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  // NOTE: preference is in-memory only for now — Milestone 1 has no storage service yet.
  // Once packages/storage (Milestone 2) is implemented, persist this to survive app restarts.
  const [preference, setPreference] = useState<ThemePreference>('system');

  const mode: ThemeMode = preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference;

  const value = useMemo<ThemeContextValue>(() => {
    const tokens = colors[mode];
    return {
      mode,
      preference,
      colors: tokens,
      typography,
      spacing,
      radius,
      shadows: createShadows(tokens),
      setPreference,
    };
  }, [mode, preference]);

  return (
    <ThemeContext.Provider value={value}>
      {/* Adapts this app's theme tokens to the shape @mobile-utility-platform/ui expects
          (Root-PRD.md §7.1, §8) so shared components render with PDF Toolkit's branding. */}
      <UiThemeProvider value={value}>{children}</UiThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme() must be called within a <ThemeProvider>.');
  }
  return ctx;
}
