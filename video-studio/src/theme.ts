export type AccentKey = 'lime' | 'blue' | 'orange' | 'violet' | 'pink';

export const ACCENTS: Record<
  AccentKey,
  { main: string; soft: string; glow: string; border: string; textOnMain: string }
> = {
  lime: {
    main: '#c6ff45',
    soft: 'rgba(198, 255, 69, 0.14)',
    glow: 'rgba(198, 255, 69, 0.28)',
    border: 'rgba(198, 255, 69, 0.38)',
    textOnMain: '#09100a',
  },
  blue: {
    main: '#38bdf8',
    soft: 'rgba(56, 189, 248, 0.15)',
    glow: 'rgba(56, 189, 248, 0.30)',
    border: 'rgba(56, 189, 248, 0.40)',
    textOnMain: '#06131c',
  },
  orange: {
    main: '#fb923c',
    soft: 'rgba(251, 146, 60, 0.15)',
    glow: 'rgba(251, 146, 60, 0.30)',
    border: 'rgba(251, 146, 60, 0.40)',
    textOnMain: '#1a0c04',
  },
  violet: {
    main: '#a78bfa',
    soft: 'rgba(167, 139, 250, 0.16)',
    glow: 'rgba(167, 139, 250, 0.32)',
    border: 'rgba(167, 139, 250, 0.42)',
    textOnMain: '#0e0720',
  },
  pink: {
    main: '#f472b6',
    soft: 'rgba(244, 114, 182, 0.15)',
    glow: 'rgba(244, 114, 182, 0.30)',
    border: 'rgba(244, 114, 182, 0.40)',
    textOnMain: '#1c0612',
  },
};

export const COLORS = {
  bg: '#090c09',
  surface: '#111612',
  surfaceLight: '#171d18',
  border: 'rgba(255, 255, 255, 0.11)',
  text: '#ffffff',
  muted: '#a1a1aa',
  dim: '#71717a',
};

export const FONT_SANS =
  "'Segoe UI', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif";
export const FONT_MONO = "'Cascadia Code', 'Consolas', 'Courier New', monospace";
