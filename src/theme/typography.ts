import { Platform } from 'react-native';

const fontFamily = {
  regular: Platform.select({ ios: 'System', android: 'sans-serif' }),
  medium: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  semiBold: Platform.select({ ios: 'System', android: 'sans-serif-medium' }),
  bold: Platform.select({ ios: 'System', android: 'sans-serif-bold' }),
  mono: Platform.select({ ios: 'Menlo', android: 'monospace' }),
};

export const typography = {
  // Display
  displayLarge: { fontSize: 34, fontWeight: '700' as const, letterSpacing: -0.5, lineHeight: 41 },
  displayMedium: { fontSize: 28, fontWeight: '700' as const, letterSpacing: -0.3, lineHeight: 34 },

  // Headings
  h1: { fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.2, lineHeight: 29 },
  h2: { fontSize: 20, fontWeight: '600' as const, letterSpacing: -0.1, lineHeight: 24 },
  h3: { fontSize: 17, fontWeight: '600' as const, lineHeight: 22 },

  // Body
  bodyLarge: { fontSize: 17, fontWeight: '400' as const, lineHeight: 26 },
  bodyMedium: { fontSize: 15, fontWeight: '400' as const, lineHeight: 22 },
  bodySmall: { fontSize: 13, fontWeight: '400' as const, lineHeight: 18 },

  // Labels
  labelLarge: { fontSize: 15, fontWeight: '600' as const, lineHeight: 20, letterSpacing: 0.1 },
  labelMedium: { fontSize: 13, fontWeight: '500' as const, lineHeight: 16, letterSpacing: 0.1 },
  labelSmall: { fontSize: 11, fontWeight: '500' as const, lineHeight: 14, letterSpacing: 0.5 },

  // Caption
  caption: { fontSize: 11, fontWeight: '400' as const, lineHeight: 13, letterSpacing: 0.3 },

  fontFamily,
} as const;
