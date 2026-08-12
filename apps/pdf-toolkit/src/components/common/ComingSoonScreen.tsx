import React from 'react';
import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useTheme } from '../../theme';
import { useTranslation } from '../../utils/i18n';
import type { RootStackParamList } from '../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ComingSoon'>;

/**
 * Generic placeholder for tool routes not built out yet. Home links every PDF tool tile here
 * so navigation end-to-end is demonstrable in Milestone 1; each tool gets its own
 * features/<name>/screens implementation in Milestones 3-8 (PRD.md §70).
 */
export function ComingSoonScreen({ route }: Props) {
  const { colors, typography, spacing } = useTheme();
  const { t } = useTranslation();
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
        padding: spacing.xl,
      }}>
      <Text style={[typography.h3, { color: colors.textPrimary, textAlign: 'center' }]}>
        {route.params.title}
      </Text>
      <Text
        style={[
          typography.body,
          { color: colors.textSecondary, marginTop: spacing.xs, textAlign: 'center' },
        ]}>
        {t('comingSoon.message')}
      </Text>
    </View>
  );
}
