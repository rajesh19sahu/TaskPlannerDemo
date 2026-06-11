import React, { createContext, useContext, useState, useEffect } from 'react';

export const THEMES = {
  dark: {
    id: 'dark',
    name: 'Dark',
    emoji: '🌙',
    preview: ['#080d1a', '#7c3aed', '#1e293b'],
    vars: {
      '--bg-base':        '#080d1a',
      '--bg-surface':     '#0b1120',
      '--bg-card':        'rgba(13,20,42,0.85)',
      '--bg-card-hover':  'rgba(20,30,58,0.96)',
      '--bg-elevated':    'rgba(10,15,35,0.98)',
      '--bg-input':       'rgba(15,23,42,0.7)',
      '--bg-subtle':      'rgba(99,120,180,0.08)',
      '--bg-nav-active':  'rgba(124,58,237,0.15)',

      '--text-primary':   '#f1f5f9',
      '--text-secondary': '#94a3b8',
      '--text-muted':     '#64748b',
      '--text-faint':     '#334155',

      '--border-subtle':  'rgba(99,120,180,0.1)',
      '--border-card':    'rgba(99,120,180,0.15)',
      '--border-hover':   'rgba(124,58,237,0.48)',
      '--border-input':   'rgba(99,120,180,0.22)',
      '--border-focus':   'rgba(124,58,237,0.6)',

      '--accent':         '#7c3aed',
      '--accent-hover':   '#6d28d9',
      '--accent-light':   'rgba(124,58,237,0.15)',
      '--accent-glow':    'rgba(124,58,237,0.3)',
      '--accent-text':    '#a78bfa',

      '--nav-indicator':  '#7c3aed',
      '--shadow-card':    '0 2px 12px rgba(0,0,0,0.35)',
      '--shadow-hover':   '0 12px 40px rgba(0,0,0,0.55)',
      '--shadow-elevated':'0 32px 80px rgba(0,0,0,0.6)',

      '--grid-color':     'rgba(99,120,180,0.03)',
      '--orb1':           'rgba(124,58,237,0.06)',
      '--orb2':           'rgba(8,145,178,0.05)',
      '--orb3':           'rgba(16,185,129,0.04)',
      '--scrollbar':      'rgba(99,120,180,0.2)',
      '--progress-track': 'rgba(99,120,180,0.12)',
      '--online-dot':     '#22c55e',
      '--gradient-btn':   'linear-gradient(135deg,#7c3aed,#5b21b6)',
    },
  },

  light: {
    id: 'light',
    name: 'Light',
    emoji: '☀️',
    preview: ['#f8fafc', '#7c3aed', '#e2e8f0'],
    vars: {
      '--bg-base':        '#f1f5f9',
      '--bg-surface':     '#ffffff',
      '--bg-card':        'rgba(255,255,255,0.95)',
      '--bg-card-hover':  'rgba(255,255,255,1)',
      '--bg-elevated':    'rgba(255,255,255,0.99)',
      '--bg-input':       'rgba(241,245,249,0.9)',
      '--bg-subtle':      'rgba(148,163,184,0.1)',
      '--bg-nav-active':  'rgba(124,58,237,0.08)',

      '--text-primary':   '#0f172a',
      '--text-secondary': '#475569',
      '--text-muted':     '#64748b',
      '--text-faint':     '#94a3b8',

      '--border-subtle':  'rgba(148,163,184,0.25)',
      '--border-card':    'rgba(148,163,184,0.3)',
      '--border-hover':   'rgba(124,58,237,0.4)',
      '--border-input':   'rgba(148,163,184,0.35)',
      '--border-focus':   'rgba(124,58,237,0.5)',

      '--accent':         '#7c3aed',
      '--accent-hover':   '#6d28d9',
      '--accent-light':   'rgba(124,58,237,0.1)',
      '--accent-glow':    'rgba(124,58,237,0.18)',
      '--accent-text':    '#7c3aed',

      '--nav-indicator':  '#7c3aed',
      '--shadow-card':    '0 1px 6px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.06)',
      '--shadow-hover':   '0 8px 30px rgba(0,0,0,0.12)',
      '--shadow-elevated':'0 20px 60px rgba(0,0,0,0.15)',

      '--grid-color':     'rgba(148,163,184,0.1)',
      '--orb1':           'rgba(124,58,237,0.04)',
      '--orb2':           'rgba(8,145,178,0.03)',
      '--orb3':           'rgba(16,185,129,0.03)',
      '--scrollbar':      'rgba(148,163,184,0.35)',
      '--progress-track': 'rgba(148,163,184,0.2)',
      '--online-dot':     '#22c55e',
      '--gradient-btn':   'linear-gradient(135deg,#7c3aed,#5b21b6)',
    },
  },

  midnight: {
    id: 'midnight',
    name: 'Midnight',
    emoji: '🌌',
    preview: ['#020408', '#06b6d4', '#0a1929'],
    vars: {
      '--bg-base':        '#020408',
      '--bg-surface':     '#050c14',
      '--bg-card':        'rgba(5,14,28,0.88)',
      '--bg-card-hover':  'rgba(8,20,40,0.96)',
      '--bg-elevated':    'rgba(4,10,22,0.99)',
      '--bg-input':       'rgba(6,18,36,0.8)',
      '--bg-subtle':      'rgba(6,182,212,0.06)',
      '--bg-nav-active':  'rgba(6,182,212,0.12)',

      '--text-primary':   '#e0f7fa',
      '--text-secondary': '#7dd3fc',
      '--text-muted':     '#4e9aae',
      '--text-faint':     '#1e4d5e',

      '--border-subtle':  'rgba(6,182,212,0.1)',
      '--border-card':    'rgba(6,182,212,0.14)',
      '--border-hover':   'rgba(6,182,212,0.5)',
      '--border-input':   'rgba(6,182,212,0.2)',
      '--border-focus':   'rgba(6,182,212,0.6)',

      '--accent':         '#06b6d4',
      '--accent-hover':   '#0891b2',
      '--accent-light':   'rgba(6,182,212,0.14)',
      '--accent-glow':    'rgba(6,182,212,0.28)',
      '--accent-text':    '#22d3ee',

      '--nav-indicator':  '#06b6d4',
      '--shadow-card':    '0 2px 12px rgba(0,0,0,0.5)',
      '--shadow-hover':   '0 12px 40px rgba(0,0,0,0.7)',
      '--shadow-elevated':'0 32px 80px rgba(0,0,0,0.8)',

      '--grid-color':     'rgba(6,182,212,0.03)',
      '--orb1':           'rgba(6,182,212,0.07)',
      '--orb2':           'rgba(99,102,241,0.05)',
      '--orb3':           'rgba(14,165,233,0.04)',
      '--scrollbar':      'rgba(6,182,212,0.2)',
      '--progress-track': 'rgba(6,182,212,0.1)',
      '--online-dot':     '#06b6d4',
      '--gradient-btn':   'linear-gradient(135deg,#0891b2,#0e7490)',
    },
  },

  forest: {
    id: 'forest',
    name: 'Forest',
    emoji: '🌿',
    preview: ['#0a1a10', '#22c55e', '#14291c'],
    vars: {
      '--bg-base':        '#091410',
      '--bg-surface':     '#0c1d16',
      '--bg-card':        'rgba(10,24,18,0.88)',
      '--bg-card-hover':  'rgba(14,32,24,0.96)',
      '--bg-elevated':    'rgba(8,18,14,0.99)',
      '--bg-input':       'rgba(10,22,16,0.8)',
      '--bg-subtle':      'rgba(34,197,94,0.06)',
      '--bg-nav-active':  'rgba(34,197,94,0.12)',

      '--text-primary':   '#f0fdf4',
      '--text-secondary': '#86efac',
      '--text-muted':     '#4ade80',
      '--text-faint':     '#166534',

      '--border-subtle':  'rgba(34,197,94,0.1)',
      '--border-card':    'rgba(34,197,94,0.14)',
      '--border-hover':   'rgba(34,197,94,0.5)',
      '--border-input':   'rgba(34,197,94,0.2)',
      '--border-focus':   'rgba(34,197,94,0.6)',

      '--accent':         '#22c55e',
      '--accent-hover':   '#16a34a',
      '--accent-light':   'rgba(34,197,94,0.14)',
      '--accent-glow':    'rgba(34,197,94,0.28)',
      '--accent-text':    '#4ade80',

      '--nav-indicator':  '#22c55e',
      '--shadow-card':    '0 2px 12px rgba(0,0,0,0.45)',
      '--shadow-hover':   '0 12px 40px rgba(0,0,0,0.65)',
      '--shadow-elevated':'0 32px 80px rgba(0,0,0,0.75)',

      '--grid-color':     'rgba(34,197,94,0.03)',
      '--orb1':           'rgba(34,197,94,0.07)',
      '--orb2':           'rgba(16,185,129,0.05)',
      '--orb3':           'rgba(20,184,166,0.04)',
      '--scrollbar':      'rgba(34,197,94,0.2)',
      '--progress-track': 'rgba(34,197,94,0.1)',
      '--online-dot':     '#22c55e',
      '--gradient-btn':   'linear-gradient(135deg,#16a34a,#15803d)',
    },
  },

  sunset: {
    id: 'sunset',
    name: 'Sunset',
    emoji: '🌅',
    preview: ['#140806', '#f97316', '#2a1208'],
    vars: {
      '--bg-base':        '#120806',
      '--bg-surface':     '#1a0e08',
      '--bg-card':        'rgba(24,12,6,0.88)',
      '--bg-card-hover':  'rgba(34,16,8,0.96)',
      '--bg-elevated':    'rgba(18,8,4,0.99)',
      '--bg-input':       'rgba(22,10,6,0.8)',
      '--bg-subtle':      'rgba(249,115,22,0.06)',
      '--bg-nav-active':  'rgba(249,115,22,0.12)',

      '--text-primary':   '#fff7ed',
      '--text-secondary': '#fdba74',
      '--text-muted':     '#c2762e',
      '--text-faint':     '#7c3a12',

      '--border-subtle':  'rgba(249,115,22,0.1)',
      '--border-card':    'rgba(249,115,22,0.14)',
      '--border-hover':   'rgba(249,115,22,0.5)',
      '--border-input':   'rgba(249,115,22,0.2)',
      '--border-focus':   'rgba(249,115,22,0.6)',

      '--accent':         '#f97316',
      '--accent-hover':   '#ea6c0a',
      '--accent-light':   'rgba(249,115,22,0.14)',
      '--accent-glow':    'rgba(249,115,22,0.28)',
      '--accent-text':    '#fb923c',

      '--nav-indicator':  '#f97316',
      '--shadow-card':    '0 2px 12px rgba(0,0,0,0.45)',
      '--shadow-hover':   '0 12px 40px rgba(0,0,0,0.65)',
      '--shadow-elevated':'0 32px 80px rgba(0,0,0,0.75)',

      '--grid-color':     'rgba(249,115,22,0.03)',
      '--orb1':           'rgba(249,115,22,0.07)',
      '--orb2':           'rgba(239,68,68,0.05)',
      '--orb3':           'rgba(234,179,8,0.04)',
      '--scrollbar':      'rgba(249,115,22,0.2)',
      '--progress-track': 'rgba(249,115,22,0.1)',
      '--online-dot':     '#22c55e',
      '--gradient-btn':   'linear-gradient(135deg,#ea580c,#c2410c)',
    },
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('taskflow_theme') || 'dark';
  });

  const theme = THEMES[themeId] || THEMES.dark;

  useEffect(() => {
    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
    // Set body background immediately to prevent flash
    document.body.style.background = theme.vars['--bg-base'];
    localStorage.setItem('taskflow_theme', themeId);
  }, [themeId, theme]);

  const setTheme = (id) => setThemeId(id);

  return (
    <ThemeContext.Provider value={{ theme, themeId, setTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
