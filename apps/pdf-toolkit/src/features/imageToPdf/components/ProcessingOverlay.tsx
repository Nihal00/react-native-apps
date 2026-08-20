import React from 'react';
import { Modal, Text, View } from 'react-native';
import { LoadingIndicator } from '@mobile-utility-platform/ui';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';

export interface ProcessingOverlayProps {
  current: number;
  total: number;
}

/** PRD.md §35 Processing UI — a real, non-fabricated percentage since we know exactly how many
 *  images have been embedded. Non-dismissable: onRequestClose is a no-op so the Android back
 *  button can't cancel mid-processing. */
export function ProcessingOverlay({ current, total }: ProcessingOverlayProps) {
  const { colors, spacing, typography, radius } = useTheme();
  const { t } = useTranslation();

  return (
    <Modal transparent visible animationType="fade" onRequestClose={() => {}}>
      <View style={{ flex: 1, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center' }}>
        <View
          style={{
            backgroundColor: colors.surface,
            borderRadius: radius.lg,
            padding: spacing.xl,
            alignItems: 'center',
            minWidth: 220,
          }}>
          <LoadingIndicator label={t('imageToPdf.processingProgress', { current, total })} />
          <Text
            style={[
              typography.bodySmall,
              { color: colors.textSecondary, marginTop: spacing.sm, textAlign: 'center' },
            ]}>
            {t('imageToPdf.processingHint')}
          </Text>
        </View>
      </View>
    </Modal>
  );
}
