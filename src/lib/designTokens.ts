export const designTokens = {
  // Colors
  colors: {
    white: '#FFFFFF',
    neutral: {
      50: '#FAFAFA',
      100: '#F3F3F3',
      200: '#E8E8E8',
      400: '#9CA3AF',
      600: '#4B5563',
      900: '#0F0F0F',
    },
    accent: '#000000',
  },

  // Typography
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    scale: {
      h1: { size: '32px', weight: 500, lineHeight: 1.2 },
      h2: { size: '24px', weight: 500, lineHeight: 1.3 },
      h3: { size: '20px', weight: 500, lineHeight: 1.4 },
      bodyLarge: { size: '18px', weight: 400, lineHeight: 1.6 },
      body: { size: '16px', weight: 400, lineHeight: 1.6 },
      bodySmall: { size: '14px', weight: 400, lineHeight: 1.6 },
      label: { size: '12px', weight: 500, lineHeight: 1.5 },
    },
  },

  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
  },

  // Breakpoints
  breakpoints: {
    mobile: '0px',
    tablet: '768px',
    desktop: '1024px',
  },

  // Max width
  maxWidth: '1240px',

  // Transitions
  transition: {
    fast: '200ms ease-out',
    standard: '300ms ease-out',
  },
} as const;

export type DesignTokens = typeof designTokens;
