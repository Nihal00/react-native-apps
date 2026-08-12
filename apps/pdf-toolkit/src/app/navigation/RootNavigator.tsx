import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../../features/splash/screens/SplashScreen';
import { HomeScreen } from '../../features/home/screens/HomeScreen';
import { HistoryScreen } from '../../features/history/screens/HistoryScreen';
import { SettingsScreen } from '../../features/settings/screens/SettingsScreen';
import { ComingSoonScreen } from '../../components/common/ComingSoonScreen';
import { useTheme } from '../../theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Root-PRD.md §10 — Root Navigation → Main App (Home, Feature, History, Settings). PDF Toolkit
// doesn't need the Onboarding/Premium sections yet (§32: minimal onboarding not required for
// MVP; §47: premium is a future roadmap item), so the stack starts at Splash and covers only
// what Milestone 1 needs to demonstrate.
export function RootNavigator() {
  const { colors, typography } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        // Built as a fresh literal rather than passing `typography.titleMedium` directly —
        // react-navigation's headerTitleStyle types `color` more narrowly than RN's TextStyle.
        headerTitleStyle: {
          fontFamily: typography.titleMedium.fontFamily,
          fontSize: typography.titleMedium.fontSize,
          fontWeight: typography.titleMedium.fontWeight,
        },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}>
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'History' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
      <Stack.Screen
        name="ComingSoon"
        component={ComingSoonScreen}
        options={({ route }) => ({ title: route.params.title })}
      />
    </Stack.Navigator>
  );
}
