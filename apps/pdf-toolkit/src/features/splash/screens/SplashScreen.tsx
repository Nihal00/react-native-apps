import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import { fileSystem } from '../../../services/storage';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const MINIMUM_SPLASH_DURATION_MS = 500;

// MVP Screens §60 item 1 — Splash / Initialization. Runs startup housekeeping — temporary
// file cleanup (§52) — before handing off to Home. Crash reporting/LevelPlay init join this
// sequence in Milestones 9-10; still not a multi-page onboarding sequence (§32).
export function SplashScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    let cancelled = false;

    async function runStartup() {
      const minimumDelay = new Promise<void>(resolve => setTimeout(resolve, MINIMUM_SPLASH_DURATION_MS));

      try {
        await fileSystem.ensureDirectories();
        await fileSystem.cleanTemporaryDirectory();
      } catch {
        // Startup housekeeping must never block the user from reaching Home (§36).
      }

      await minimumDelay;
      if (!cancelled) {
        navigation.replace('Home');
      }
    }

    runStartup();
    return () => {
      cancelled = true;
    };
  }, [navigation]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[typography.h1, { color: colors.textPrimary }]}>{t('common.appName')}</Text>
      <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
        {t('common.tagline')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
