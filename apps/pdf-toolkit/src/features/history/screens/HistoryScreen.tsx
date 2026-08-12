import React from 'react';
import { View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { EmptyState } from '@mobile-utility-platform/ui';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'History'>;

// PDF Toolkit PRD §24 (File History) / §33 (Empty State). History storage/list itself is
// Milestone 8 — this establishes the route and its empty state.
export function HistoryScreen({ navigation }: Props) {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background, justifyContent: 'center' }}>
      <EmptyState
        title={t('history.emptyTitle')}
        description={t('history.emptyDescription')}
        actionLabel={t('history.createPdf')}
        onAction={() => navigation.navigate('Home')}
      />
    </View>
  );
}
