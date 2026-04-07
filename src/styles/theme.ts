export const darkTheme = {
  // Primary gradient
  primaryDim: '#0070eb',
  primary: '#85adff',
  onPrimary: '#002c65',
  primaryContainer: '#6c9fff',
  onPrimaryContainer: '#00214f',
  primaryFixed: '#6c9fff',
  primaryFixedDim: '#5191ff',
  onPrimaryFixed: '#000000',
  onPrimaryFixedVariant: '#002a61',

  // Secondary
  secondary: '#7f98ff',
  secondaryDim: '#7f98ff',
  onSecondary: '#00185e',
  secondaryContainer: '#1f3da1',
  onSecondaryContainer: '#c5ceff',
  secondaryFixed: '#c6cfff',
  secondaryFixedDim: '#b4c1ff',
  onSecondaryFixed: '#00288d',
  onSecondaryFixedVariant: '#2c48ac',

  // Tertiary
  tertiary: '#fab0ff',
  tertiaryDim: '#e48fec',
  onTertiary: '#6b1f77',
  tertiaryContainer: '#f39cfb',
  onTertiaryContainer: '#60136d',
  tertiaryFixed: '#f39cfb',
  tertiaryFixedDim: '#e48fec',
  onTertiaryFixed: '#41004d',
  onTertiaryFixedVariant: '#6a1f76',

  // Error
  error: '#ff716c',
  errorDim: '#d7383b',
  onError: '#490006',
  errorContainer: '#9f0519',
  onErrorContainer: '#ffa8a3',

  // Surface hierarchy
  surface: '#0e0e0e',
  surfaceDim: '#0e0e0e',
  surfaceBright: '#2c2c2c',
  surfaceContainerLowest: '#000000',
  surfaceContainerLow: '#131313',
  surfaceContainer: '#1a1a1a',
  surfaceContainerHigh: '#20201f',
  surfaceContainerHighest: '#262626',
  onSurface: '#ffffff',
  onSurfaceVariant: '#adaaaa',
  inverseSurface: '#fcf9f8',
  inverseOnSurface: '#565555',

  // Outline
  outline: '#767575',
  outlineVariant: '#484847',

  // Background
  background: '#0e0e0e',
  onBackground: '#ffffff',

  // Surface tint
  surfaceTint: '#85adff',
  inversePrimary: '#005bc2',
};

export const lightTheme = darkTheme;

export type ThemeType = typeof darkTheme;
