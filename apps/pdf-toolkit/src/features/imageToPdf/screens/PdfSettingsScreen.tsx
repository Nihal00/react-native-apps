import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Button, ErrorState, OptionRow } from '@mobile-utility-platform/ui';
import { useTheme } from '../../../theme';
import { useTranslation } from '../../../utils/i18n';
import { createPdfFromImages, DEFAULT_IMAGE_TO_PDF_SETTINGS, type ImageToPdfSettings } from '../../../services/pdf';
import { ProcessingOverlay } from '../components/ProcessingOverlay';
import type { RootStackParamList } from '../../../app/navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ImageToPdfSettings'>;

// PDF Toolkit PRD §14 Image-to-PDF Settings + §35 Processing UI.
export function PdfSettingsScreen({ route, navigation }: Props) {
  const { images } = route.params;
  const { colors, spacing } = useTheme();
  const { t } = useTranslation();
  const [settings, setSettings] = useState<ImageToPdfSettings>(DEFAULT_IMAGE_TO_PDF_SETTINGS);
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  function updateSetting<K extends keyof ImageToPdfSettings>(key: K, value: ImageToPdfSettings[K]) {
    setSettings(current => ({ ...current, [key]: value }));
  }

  async function handleCreate() {
    setError(null);
    setProgress({ current: 0, total: images.length });
    try {
      const result = await createPdfFromImages(images, settings, (current, total) => setProgress({ current, total }));
      navigation.replace('ImageToPdfSuccess', {
        fileName: result.fileName,
        filePath: result.filePath,
        sizeBytes: result.sizeBytes,
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : t('imageToPdf.errorGeneric'));
    } finally {
      setProgress(null);
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['bottom']}>
      <ScrollView contentContainerStyle={{ padding: spacing.md }}>
        <OptionRow
          label={t('imageToPdf.pageSize')}
          value={settings.pageSize}
          onChange={value => updateSetting('pageSize', value)}
          options={[
            { value: 'a4', label: t('imageToPdf.pageSizeA4') },
            { value: 'letter', label: t('imageToPdf.pageSizeLetter') },
            { value: 'fitToImage', label: t('imageToPdf.pageSizeFit') },
          ]}
        />
        <OptionRow
          label={t('imageToPdf.orientation')}
          value={settings.orientation}
          onChange={value => updateSetting('orientation', value)}
          options={[
            { value: 'auto', label: t('imageToPdf.orientationAuto') },
            { value: 'portrait', label: t('imageToPdf.orientationPortrait') },
            { value: 'landscape', label: t('imageToPdf.orientationLandscape') },
          ]}
        />
        <OptionRow
          label={t('imageToPdf.imageFit')}
          value={settings.imageFit}
          onChange={value => updateSetting('imageFit', value)}
          options={[
            { value: 'fit', label: t('imageToPdf.imageFitFit') },
            { value: 'fill', label: t('imageToPdf.imageFitFill') },
          ]}
        />
        <OptionRow
          label={t('imageToPdf.margin')}
          value={settings.margin}
          onChange={value => updateSetting('margin', value)}
          options={[
            { value: 'none', label: t('imageToPdf.marginNone') },
            { value: 'small', label: t('imageToPdf.marginSmall') },
            { value: 'medium', label: t('imageToPdf.marginMedium') },
            { value: 'large', label: t('imageToPdf.marginLarge') },
          ]}
        />
        <OptionRow
          label={t('imageToPdf.quality')}
          value={settings.quality}
          onChange={value => updateSetting('quality', value)}
          options={[
            { value: 'low', label: t('imageToPdf.qualityLow') },
            { value: 'medium', label: t('imageToPdf.qualityMedium') },
            { value: 'high', label: t('imageToPdf.qualityHigh') },
          ]}
        />

        {error ? <ErrorState message={error} onRetry={handleCreate} /> : null}
      </ScrollView>

      <View style={{ padding: spacing.md }}>
        <Button label={t('imageToPdf.createPdf')} fullWidth onPress={handleCreate} disabled={!!progress} />
      </View>

      {progress ? <ProcessingOverlay current={progress.current} total={progress.total} /> : null}
    </SafeAreaView>
  );
}
