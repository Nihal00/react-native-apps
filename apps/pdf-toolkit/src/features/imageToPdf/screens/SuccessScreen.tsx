import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button } from '@mobile-utility-platform/ui';
import { formatFileSize } from '@mobile-utility-platform/utilities';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import { shareFile } from '../../../services/storage';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ImageToPdfSuccess'>;

// PDF Toolkit PRD §27 Save & Share. "Open" is left out for now — there's no in-app PDF viewer
// to open into until Milestone 7 (PRD.md §60 item 13); sharing already lets the user hand the
// file to any PDF viewer they have, so the core need is covered without a half-built action.
export function ImageToPdfSuccessScreen({ route, navigation }: Props) {
  const { fileName, filePath, sizeBytes } = route.params;
  const { colors, spacing, typography } = useTheme();
  const { t } = useTranslation();
  const [sharing, setSharing] = useState(false);

  async function handleShare() {
    setSharing(true);
    try {
      await shareFile(filePath, { mimeType: 'application/pdf', title: fileName });
    } finally {
      setSharing(false);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: spacing.xl }}>
        <Text style={[typography.h2, { color: colors.textPrimary, textAlign: 'center' }]}>
          {t('imageToPdf.successTitle')}
        </Text>
        <Text
          style={[typography.body, { color: colors.textPrimary, marginTop: spacing.md, textAlign: 'center' }]}
          numberOfLines={2}>
          {fileName}
        </Text>
        <Text style={[typography.bodySmall, { color: colors.textSecondary, marginTop: spacing.xxs }]}>
          {formatFileSize(sizeBytes)}
        </Text>

        <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.xl }}>
          <Button label={t('imageToPdf.share')} onPress={handleShare} loading={sharing} />
          <Button label={t('imageToPdf.done')} variant="outline" onPress={() => navigation.popToTop()} />
        </View>
      </View>
    </SafeAreaView>
  );
}
