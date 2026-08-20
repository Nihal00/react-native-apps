import React from 'react';
import { Image as RNImage, Pressable, Text, View } from 'react-native';
import { Card } from '@mobile-utility-platform/ui';
import { formatFileSize } from '@mobile-utility-platform/utilities';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import type { SelectedImage } from '../types';

export interface SelectedImageRowProps {
  image: SelectedImage;
  isFirst: boolean;
  isLast: boolean;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onPreview: () => void;
}

/** One row in the Image → PDF selection list — thumbnail/preview, name/size, and the
 *  move-up/move-down/remove controls that stand in for drag reordering (PRD.md §13). Plain
 *  text actions rather than icon glyphs, matching the rest of the app and PRD.md §53
 *  ("icons must not be the only indication of an action"). */
export function SelectedImageRow({ image, isFirst, isLast, onRemove, onMoveUp, onMoveDown, onPreview }: SelectedImageRowProps) {
  const { colors, spacing, typography, radius } = useTheme();
  const { t } = useTranslation();

  return (
    <Card style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm }}>
      <Pressable
        onPress={onPreview}
        accessibilityRole="button"
        accessibilityLabel={t('imageToPdf.previewImage', { name: image.name })}>
        <RNImage source={{ uri: image.uri }} style={{ width: 56, height: 56, borderRadius: radius.sm }} />
      </Pressable>

      <View style={{ flex: 1, marginLeft: spacing.sm, marginRight: spacing.sm }}>
        <Text numberOfLines={1} style={[typography.bodyMedium, { color: colors.textPrimary }]}>
          {image.name}
        </Text>
        {image.size != null ? (
          <Text style={[typography.caption, { color: colors.textSecondary }]}>{formatFileSize(image.size)}</Text>
        ) : null}
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <RowAction label={t('imageToPdf.moveUp')} disabled={isFirst} onPress={onMoveUp} />
          <RowAction label={t('imageToPdf.moveDown')} disabled={isLast} onPress={onMoveDown} />
        </View>
        <Pressable
          onPress={onRemove}
          accessibilityRole="button"
          accessibilityLabel={t('imageToPdf.remove')}
          hitSlop={12}
          style={{ marginTop: spacing.xxs, minHeight: 44, justifyContent: 'center' }}>
          <Text style={[typography.label, { color: colors.error }]}>{t('imageToPdf.remove')}</Text>
        </Pressable>
      </View>
    </Card>
  );
}

// Minimum 44x44 touch target (PRD.md §53) despite the small text — hitSlop alone isn't enough
// once several of these controls sit close together in a row.
function RowAction({ label, disabled, onPress }: { label: string; disabled: boolean; onPress: () => void }) {
  const { colors, typography } = useTheme();
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={8}
      style={{ minHeight: 44, minWidth: 44, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={[typography.label, { color: disabled ? colors.textDisabled : colors.primary }]}>{label}</Text>
    </Pressable>
  );
}
