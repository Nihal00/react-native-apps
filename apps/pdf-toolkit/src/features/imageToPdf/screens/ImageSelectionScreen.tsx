import React, { useState } from 'react';
import { FlatList, Image as RNImage, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, EmptyState } from '@mobile-utility-platform/ui';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import { pickImagesForConversion } from '../../../services/filePicker';
import { useSelectedImages } from '../hooks/useSelectedImages';
import { SelectedImageRow } from '../components/SelectedImageRow';
import type { RootStackParamList } from '../../../app/navigation/types';
import type { SelectedImage } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ImageToPdfSelect'>;

// PDF Toolkit PRD §12-14: Image Picker → Select Images → Reorder Images → Preview, combined
// into one screen per PRD.md §60 ("some screens can be implemented as reusable flows rather
// than separate navigation destinations").
export function ImageSelectionScreen({ navigation }: Props) {
  const { colors, spacing, typography } = useTheme();
  const { t } = useTranslation();
  const { images, addImages, removeImage, moveImage } = useSelectedImages();
  const [picking, setPicking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [previewImage, setPreviewImage] = useState<SelectedImage | null>(null);

  const handlePick = async () => {
    setErrorMessage(null);
    setPicking(true);
    try {
      const outcome = await pickImagesForConversion();
      if (outcome.errorMessage) {
        setErrorMessage(outcome.errorMessage);
        return;
      }
      const { rejectedCount } = addImages(outcome.images);
      if (rejectedCount > 0) {
        setErrorMessage(t('imageToPdf.errorSomeUnsupported', { count: rejectedCount }));
      }
    } finally {
      setPicking(false);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['bottom']}>
      {images.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center' }}>
          <EmptyState
            title={t('imageToPdf.emptyTitle')}
            description={t('imageToPdf.emptyDescription')}
            actionLabel={t('imageToPdf.selectImages')}
            onAction={handlePick}
          />
          {errorMessage ? (
            <Text
              style={[
                typography.bodySmall,
                { color: colors.error, textAlign: 'center', marginTop: spacing.sm, paddingHorizontal: spacing.xl },
              ]}>
              {errorMessage}
            </Text>
          ) : null}
        </View>
      ) : (
        <>
          <FlatList
            data={images}
            keyExtractor={item => item.id}
            contentContainerStyle={{ padding: spacing.md }}
            ListHeaderComponent={
              <Text style={[typography.bodySmall, { color: colors.textSecondary, marginBottom: spacing.sm }]}>
                {t('imageToPdf.imageCount', { count: images.length })}
              </Text>
            }
            renderItem={({ item, index }) => (
              <SelectedImageRow
                image={item}
                isFirst={index === 0}
                isLast={index === images.length - 1}
                onRemove={() => removeImage(item.id)}
                onMoveUp={() => moveImage(item.id, 'up')}
                onMoveDown={() => moveImage(item.id, 'down')}
                onPreview={() => setPreviewImage(item)}
              />
            )}
            ListFooterComponent={
              <Button label={t('imageToPdf.addMore')} variant="outline" fullWidth onPress={handlePick} loading={picking} />
            }
          />
          {errorMessage ? (
            <Text
              style={[
                typography.bodySmall,
                { color: colors.error, textAlign: 'center', marginBottom: spacing.xs, paddingHorizontal: spacing.md },
              ]}>
              {errorMessage}
            </Text>
          ) : null}
          <View style={{ padding: spacing.md }}>
            <Button
              label={t('imageToPdf.next')}
              fullWidth
              onPress={() => navigation.navigate('ImageToPdfSettings', { images })}
            />
          </View>
        </>
      )}

      <Modal visible={!!previewImage} transparent animationType="fade" onRequestClose={() => setPreviewImage(null)}>
        <Pressable
          style={{ flex: 1, backgroundColor: colors.overlay, alignItems: 'center', justifyContent: 'center' }}
          accessibilityRole="button"
          accessibilityLabel={t('imageToPdf.closePreview')}
          onPress={() => setPreviewImage(null)}>
          {previewImage ? (
            <RNImage source={{ uri: previewImage.uri }} style={styles.previewImage} resizeMode="contain" />
          ) : null}
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  previewImage: { width: '90%', height: '75%' },
});
