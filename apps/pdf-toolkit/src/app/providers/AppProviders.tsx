import React, { type ReactNode } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  NavigationContainer,
  DefaultTheme,
  DarkTheme,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import { ThemeProvider, useTheme } from '../../theme';

function NavigationThemeBridge({ children }: { children: ReactNode }) {
  const { mode, colors } = useTheme();
  const base = mode === 'dark' ? DarkTheme : DefaultTheme;

  const navigationTheme: NavigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.error,
    },
  };

  return (
    <>
      {/* RN's Android edge-to-edge layout (0.76+) no longer supports a StatusBar background
          color prop — the status bar is transparent over `contentStyle`/screen background. */}
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />
      <NavigationContainer theme={navigationTheme}>{children}</NavigationContainer>
    </>
  );
}

// Composes every app-wide provider in one place (Root-PRD.md §6: src/app/providers) so
// App.tsx stays a thin entry point.
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationThemeBridge>{children}</NavigationThemeBridge>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
