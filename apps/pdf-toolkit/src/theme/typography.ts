import { Platform, type TextStyle } from 'react-native';

// Typography scale (Root-PRD.md §9). Uses the OS default system font (San Francisco / Roboto)
// rather than bundling a custom font for the MVP — keeps app size down and matches platform
// conventions. Revisit if brand identity later calls for a custom typeface.
const fontFamily = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'System',
});

const fontFamilyMedium = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

interface TextVariant extends TextStyle {
  fontSize: number;
  lineHeight: number;
  fontWeight: TextStyle['fontWeight'];
}

function variant(
  fontSize: number,
  lineHeight: number,
  fontWeight: TextStyle['fontWeight'] = '400',
  family: string | undefined = fontFamily,
): TextVariant {
  return { fontFamily: family, fontSize, lineHeight, fontWeight };
}

export const typography = {
  h1: variant(28, 36, '700', fontFamilyMedium),
  h2: variant(24, 32, '700', fontFamilyMedium),
  h3: variant(20, 28, '600', fontFamilyMedium),
  titleMedium: variant(17, 24, '600', fontFamilyMedium),
  body: variant(15, 22, '400'),
  bodyMedium: variant(15, 22, '500'),
  bodySmall: variant(13, 18, '400'),
  caption: variant(12, 16, '400'),
  button: variant(15, 20, '600', fontFamilyMedium),
  label: variant(13, 16, '600', fontFamilyMedium),
} as const;

export type TypographyToken = keyof typeof typography;
