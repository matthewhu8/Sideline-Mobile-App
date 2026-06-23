// Central design tokens. Tweak these to restyle the whole app.
export const colors = {
  bgTop: '#0C1311',
  bgBottom: '#070A09',
  card: '#131A17',
  cardHi: '#17201C',
  border: '#27332C',
  green: '#2BE07E',
  greenDk: '#159A57',
  greenDeep: '#0E3322',
  text: '#EAF2EE',
  sub: '#8FA39B',
  muted: '#5B6D65',
  chip: '#16201C',
  chipBorder: '#28352E',
  amber: '#FFC24B',
  red: '#FF6B6B',
  onGreen: '#06231A',
};

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 22,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
};

export const font = {
  // System font; swap for a custom family loaded via expo-font if desired.
  regular: '400' as const,
  semibold: '600' as const,
  bold: '700' as const,
};
