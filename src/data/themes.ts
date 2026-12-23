export type ThemeId =
  | 'forest-coral'
  | 'purple-gold'
  | 'navy-orange';

export interface SiteTheme {
  id: ThemeId;
  name: string;
  source: string;
  isLight: boolean;
  swatches: string[];
  vars: {
    bg: string;
    bgAlt: string;
    surface: string;
    surfaceDeep: string;
    navBg: string;
    footerBg: string;
    text: string;
    textSoft: string;
    textMuted: string;
    accent: string;
    accentHover: string;
    onAccent: string;
    border: string;
    borderStrong: string;
    hoverTint: string;
    orbA: string;
    orbB: string;
    gridLine: string;
  };
  canvas: {
    bgTop: string;
    bgMid: string;
    bgBot: string;
    figure: string;
    shadowA: string;
    shadowB: string;
    particleA: string;
    particleB: string;
  };
}

export const SITE_THEMES: SiteTheme[] = [
  {
    id: 'forest-coral',
    name: 'Forest, Cream & Coral',
    source: 'Reel 2',
    isLight: false,
    swatches: ['#2D4938', '#F3EAD8', '#FF7F50'],
    vars: {
      bg: '#182920',
      bgAlt: 'rgba(35, 58, 44, 0.78)',
      surface: '#233A2C',
      surfaceDeep: '#1A2C22',
      navBg: 'rgba(24, 41, 32, 0.90)',
      footerBg: '#14231A',
      text: '#F3EAD8',
      textSoft: '#E3D8C3',
      textMuted: '#C4B8A0',
      accent: '#FF7F50',
      accentHover: '#FF946B',
      onAccent: '#14231A',
      border: 'rgba(243, 234, 216, 0.16)',
      borderStrong: 'rgba(243, 234, 216, 0.30)',
      hoverTint: 'rgba(243, 234, 216, 0.08)',
      orbA: 'rgba(45, 73, 56, 0.85)',
      orbB: 'rgba(255, 127, 80, 0.18)',
      gridLine: 'rgba(243, 234, 216, 0.055)',
    },
    canvas: {
      bgTop: '#182920',
      bgMid: '#243C2E',
      bgBot: '#14231B',
      figure: 'rgba(243, 234, 216, 0.32)',
      shadowA: 'rgba(255, 127, 80, 0.18)',
      shadowB: 'rgba(243, 234, 216, 0.08)',
      particleA: 'rgba(255, 127, 80, 0.55)',
      particleB: 'rgba(243, 234, 216, 0.35)',
    },
  },
  {
    id: 'purple-gold',
    name: 'Dusty Purple, Charcoal & Gold',
    source: 'Reel 2',
    isLight: false,
    swatches: ['#6B587C', '#2C2830', '#F3BF4C'],
    vars: {
      bg: '#1F1B24',
      bgAlt: 'rgba(44, 40, 48, 0.82)',
      surface: '#352D3F',
      surfaceDeep: '#241F2B',
      navBg: 'rgba(31, 27, 36, 0.90)',
      footerBg: '#19161D',
      text: '#F5EFF8',
      textSoft: '#E2D7E8',
      textMuted: '#C2B4CC',
      accent: '#F3BF4C',
      accentHover: '#F8CE6E',
      onAccent: '#1F1B24',
      border: 'rgba(245, 239, 248, 0.16)',
      borderStrong: 'rgba(243, 191, 76, 0.42)',
      hoverTint: 'rgba(107, 88, 124, 0.22)',
      orbA: 'rgba(107, 88, 124, 0.50)',
      orbB: 'rgba(243, 191, 76, 0.16)',
      gridLine: 'rgba(245, 239, 248, 0.055)',
    },
    canvas: {
      bgTop: '#1F1B24',
      bgMid: '#3C3147',
      bgBot: '#18141C',
      figure: 'rgba(245, 239, 248, 0.30)',
      shadowA: 'rgba(243, 191, 76, 0.18)',
      shadowB: 'rgba(107, 88, 124, 0.16)',
      particleA: 'rgba(243, 191, 76, 0.58)',
      particleB: 'rgba(245, 239, 248, 0.30)',
    },
  },
  {
    id: 'navy-orange',
    name: 'Navy, Sandal & Orange',
    source: 'Reel 2',
    isLight: false,
    swatches: ['#1B274A', '#E7D7BA', '#F38C28'],
    vars: {
      bg: '#121B35',
      bgAlt: 'rgba(27, 39, 74, 0.78)',
      surface: '#1F2D54',
      surfaceDeep: '#15203E',
      navBg: 'rgba(18, 27, 53, 0.90)',
      footerBg: '#0E1529',
      text: '#E7D7BA',
      textSoft: '#D7C6A9',
      textMuted: '#B8A88D',
      accent: '#F38C28',
      accentHover: '#FFA147',
      onAccent: '#121B35',
      border: 'rgba(231, 215, 186, 0.16)',
      borderStrong: 'rgba(243, 140, 40, 0.42)',
      hoverTint: 'rgba(231, 215, 186, 0.08)',
      orbA: 'rgba(27, 39, 74, 0.90)',
      orbB: 'rgba(243, 140, 40, 0.16)',
      gridLine: 'rgba(231, 215, 186, 0.055)',
    },
    canvas: {
      bgTop: '#121B35',
      bgMid: '#1E2D55',
      bgBot: '#0E1529',
      figure: 'rgba(231, 215, 186, 0.30)',
      shadowA: 'rgba(243, 140, 40, 0.20)',
      shadowB: 'rgba(231, 215, 186, 0.08)',
      particleA: 'rgba(243, 140, 40, 0.58)',
      particleB: 'rgba(231, 215, 186, 0.34)',
    },
  },
];

export const DEFAULT_THEME_ID: ThemeId = 'forest-coral';
export const THEME_ROTATE_INTERVAL_MS = 12000;
const STORAGE_KEY = 'ihtisham_theme_id';
const AUTO_CYCLE_KEY = 'ihtisham_theme_auto_cycle';

export function getThemeById(id: string | null | undefined): SiteTheme {
  return SITE_THEMES.find((t) => t.id === id) ?? SITE_THEMES[0];
}

export function getNextThemeId(currentId: ThemeId): ThemeId {
  const idx = SITE_THEMES.findIndex((t) => t.id === currentId);
  return SITE_THEMES[(idx + 1) % SITE_THEMES.length].id;
}

export function loadSavedThemeId(): ThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && SITE_THEMES.some((t) => t.id === saved)) {
      return saved as ThemeId;
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_THEME_ID;
}

export function saveThemeId(id: ThemeId): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // ignore storage errors
  }
}

export function loadAutoCyclePreference(): boolean {
  try {
    const saved = window.localStorage.getItem(AUTO_CYCLE_KEY);
    if (saved === 'false') return false;
  } catch {
    // ignore storage errors
  }
  return true;
}

export function saveAutoCyclePreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(AUTO_CYCLE_KEY, String(enabled));
  } catch {
    // ignore storage errors
  }
}

export function applyThemeCssVars(theme: SiteTheme): void {
  const root = document.documentElement;
  const v = theme.vars;
  root.setAttribute('data-theme', 'dark');

  // Portfolio theme tokens
  root.style.setProperty('--t-bg', v.bg);
  root.style.setProperty('--t-bg-alt', v.bgAlt);
  root.style.setProperty('--t-surface', v.surface);
  root.style.setProperty('--t-surface-deep', v.surfaceDeep);
  root.style.setProperty('--t-nav-bg', v.navBg);
  root.style.setProperty('--t-footer-bg', v.footerBg);
  root.style.setProperty('--t-text', v.text);
  root.style.setProperty('--t-text-soft', v.textSoft);
  root.style.setProperty('--t-text-muted', v.textMuted);
  root.style.setProperty('--t-accent', v.accent);
  root.style.setProperty('--t-accent-hover', v.accentHover);
  root.style.setProperty('--t-on-accent', v.onAccent);
  root.style.setProperty('--t-border', v.border);
  root.style.setProperty('--t-border-strong', v.borderStrong);
  root.style.setProperty('--t-hover-tint', v.hoverTint);
  root.style.setProperty('--t-orb-a', v.orbA);
  root.style.setProperty('--t-orb-b', v.orbB);
  root.style.setProperty('--t-grid-line', v.gridLine);

  // Astryx cascade token bindings (zero React context re-renders)
  root.style.setProperty('--color-background-body', v.bg);
  root.style.setProperty('--color-background-surface', v.surfaceDeep);
  root.style.setProperty('--color-background-card', v.surface);
  root.style.setProperty('--color-background-muted', v.surfaceDeep);
  root.style.setProperty('--color-background-popover', v.surface);
  root.style.setProperty('--color-text-primary', v.text);
  root.style.setProperty('--color-text-secondary', v.textMuted);
  root.style.setProperty('--color-text-accent', v.accent);
  root.style.setProperty('--color-accent', v.accent);
  root.style.setProperty('--color-accent-muted', `color-mix(in srgb, ${v.accent} 16%, transparent)`);
  root.style.setProperty('--color-border', v.border);
  root.style.setProperty('--color-border-emphasized', v.borderStrong);
  root.style.setProperty('--color-border-control', v.borderStrong);

  // Hairline isometric figure tokens (zero re-render theme sync)
  root.style.setProperty('--hairline-plate', v.surface);
  root.style.setProperty('--hairline-hi', v.accent);
  root.style.setProperty('--hairline-edge', v.text);
  root.style.setProperty('--hairline-mid', v.textMuted);
  root.style.setProperty('--hairline-lo', v.borderStrong);
  root.style.setProperty('--hairline-stroke', '0.95');

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', v.bg);
  }
}
