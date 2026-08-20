import React from 'react';
import { ScrollView, Text } from 'react-native';
import { OptionRow } from '@mobile-utility-platform/ui';
import { useTheme, type ThemePreference } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import { appConfig } from '../../../app/config/appConfig';

// PDF Toolkit PRD §61 — Settings. Only Appearance + About are wired up in Milestone 1: they're
// what's needed to prove the theme system end-to-end. Notifications/Preferences/Privacy rows
// need real content (privacy policy, default PDF settings) that later milestones provide.
const THEME_OPTIONS: { value: ThemePreference; labelKey: string }[] = [
  { value: 'light', labelKey: 'settings.themeLight' },
  { value: 'dark', labelKey: 'settings.themeDark' },
  { value: 'system', labelKey: 'settings.themeSystem' },
];

export function SettingsScreen() {
  const { colors, spacing, typography, preference, setPreference } = useTheme();
  const { t } = useTranslation();

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.md }}>
      <OptionRow
        label={t('settings.appearance')}
        value={preference}
        onChange={setPreference}
        options={THEME_OPTIONS.map(option => ({ value: option.value, label: t(option.labelKey) }))}
      />

      <Text style={[typography.label, { color: colors.textSecondary, marginBottom: spacing.sm }]}>
        {t('settings.about')}
      </Text>
      <Text style={[typography.body, { color: colors.textPrimary }]}>{appConfig.appName}</Text>
      <Text style={[typography.bodySmall, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
        {t('settings.version', { version: appConfig.version, environment: appConfig.environment })}
      </Text>
    </ScrollView>
  );
}
