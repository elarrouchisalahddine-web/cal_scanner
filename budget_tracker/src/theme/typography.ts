import type { TextStyle } from 'react-native';
import { AppColors } from './colors';

// Single point of change for the font, mirroring AppTypography in the Flutter app.
export const Fonts = {
  regular: 'Poppins_400Regular',
  medium: 'Poppins_500Medium',
  semiBold: 'Poppins_600SemiBold',
  bold: 'Poppins_700Bold',
  extraBold: 'Poppins_800ExtraBold',
} as const;

const font = (fontSize: number, fontFamily: string, extra: TextStyle = {}): TextStyle => ({
  fontSize,
  fontFamily,
  color: AppColors.black,
  ...extra,
});

export const Typography = {
  displayLarge: font(44, Fonts.bold, { letterSpacing: -1.5, lineHeight: 50 }),
  displaySmall: font(28, Fonts.semiBold, { letterSpacing: -0.5, lineHeight: 34 }),
  headlineLarge: font(30, Fonts.bold, { letterSpacing: -0.25, lineHeight: 39 }),
  headlineMedium: font(24, Fonts.semiBold, { lineHeight: 32 }),
  headlineSmall: font(16, Fonts.semiBold, { lineHeight: 22 }),
  titleLarge: font(16, Fonts.medium, { lineHeight: 22 }),
  titleMedium: font(14, Fonts.medium, { lineHeight: 20 }),
  titleSmall: font(12, Fonts.medium, { lineHeight: 18 }),
  bodyLarge: font(16, Fonts.regular, { lineHeight: 25 }),
  bodyMedium: font(14, Fonts.regular, { lineHeight: 22 }),
  bodySmall: font(12, Fonts.regular, { lineHeight: 18 }),
  labelLarge: font(14, Fonts.bold),
  labelSmall: font(10, Fonts.bold, { letterSpacing: 0.5 }),
} satisfies Record<string, TextStyle>;
