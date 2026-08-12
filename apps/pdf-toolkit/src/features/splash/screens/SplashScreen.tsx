import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

// MVP Screens §60 item 1 — Splash / Initialization. Kept intentionally brief: this is where
// later milestones will run startup work (temp-file cleanup §52, crash reporting init,
// LevelPlay init) before handing off to Home — not a multi-page onboarding sequence (§32).
export function SplashScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Home'), 500);
    return () => clearTimeout(timer);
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
