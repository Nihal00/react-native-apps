import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Card } from '@mobile-utility-platform/ui';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// PDF Toolkit PRD §9 MVP feature list + §10 Home Screen layout. Tool tiles route to
// ComingSoon until each tool's own feature module lands (Milestones 3-8) — Image → PDF is
// live as of Milestone 3 and routes into its own flow instead.
const TOOLS: { key: string; titleKey: string; route?: 'ImageToPdfSelect' }[] = [
  { key: 'image-to-pdf', titleKey: 'home.tools.imageToPdf', route: 'ImageToPdfSelect' },
  { key: 'merge-pdf', titleKey: 'home.tools.mergePdf' },
  { key: 'split-pdf', titleKey: 'home.tools.splitPdf' },
  { key: 'compress-pdf', titleKey: 'home.tools.compressPdf' },
  { key: 'pdf-to-image', titleKey: 'home.tools.pdfToImage' },
  { key: 'rotate-pdf', titleKey: 'home.tools.rotatePdf' },
];

export function HomeScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const { t } = useTranslation();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        <View style={styles.header}>
          <View>
            <Text style={[typography.h1, { color: colors.textPrimary }]}>{t('common.appName')}</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
              {t('common.tagline')}
            </Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('common.settings')}
            onPress={() => navigation.navigate('Settings')}
            hitSlop={8}>
            <Text style={[typography.bodyMedium, { color: colors.primary }]}>{t('common.settings')}</Text>
          </Pressable>
        </View>

        <View style={[styles.grid, { marginTop: spacing.lg, rowGap: spacing.sm }]}>
          {TOOLS.map(tool => (
            <Pressable
              key={tool.key}
              style={styles.tile}
              accessibilityRole="button"
              onPress={() =>
                tool.route
                  ? navigation.navigate(tool.route)
                  : navigation.navigate('ComingSoon', { title: t(tool.titleKey) })
              }>
              <Card>
                <Text style={[typography.titleMedium, { color: colors.textPrimary }]}>{t(tool.titleKey)}</Text>
              </Card>
            </Pressable>
          ))}
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate('History')}
          style={{ marginTop: spacing.lg, alignSelf: 'center' }}>
          <Text style={[typography.bodyMedium, { color: colors.primary }]}>{t('common.history')}</Text>
        </Pressable>
      </ScrollView>

      {/* AD AREA reserved per PRD.md §10/§11 — wired up once packages/ads (Milestone 9) exists. */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  tile: { width: '48%' },
});
