export const colors = {
  // Primary brand
  primary: '#1A1A2E',
  primaryLight: '#16213E',
  accent: '#E94560',
  accentLight: '#FF6B6B',

  // Surfaces
  background: '#0F0F1A',
  surface: '#1A1A2E',
  surfaceElevated: '#242438',
  card: '#1E1E30',

  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B8',
  textMuted: '#5C5C7A',
  textInverse: '#0F0F1A',

  // Status
  success: '#4CAF82',
  error: '#E94560',
  warning: '#F5A623',
  info: '#4ECDC4',

  // Borders
  border: '#2A2A42',
  borderLight: '#333350',

  // Overlays
  overlay: 'rgba(0, 0, 0, 0.6)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',

  // Heart / Like
  like: '#E94560',
  likeInactive: '#5C5C7A',

  // Skeleton shimmer
  shimmerBase: '#1E1E30',
  shimmerHighlight: '#2A2A42',

  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
} as const;

export type ColorKey = keyof typeof colors;
