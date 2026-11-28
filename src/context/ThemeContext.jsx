import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundManager } from '../utils/audio';

const STORAGE_KEY = 'neural_dimension_preferences_v2';

export const THEMES = {
  'neural-dark': {
    id: 'neural-dark',
    name: 'Neural Dark',
    subtitle: 'Midnight Black & Electric Blue/Violet',
    accent: '#8B5CF6',
    secondary: '#38BDF8',
    bg: '#070B14',
    cardBg: 'rgba(15, 23, 42, 0.75)',
    border: 'rgba(139, 92, 246, 0.3)',
    text: '#F1F5F9',
    mutedText: '#94A3B8',
    glowColor: 'rgba(139, 92, 246, 0.4)',
    badge: 'Original AI Vision'
  },
  'cyberpunk': {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    subtitle: 'Dark Charcoal & Neon Pink/Cyan',
    accent: '#F43F5E',
    secondary: '#06B6D4',
    bg: '#0B0C10',
    cardBg: 'rgba(20, 23, 33, 0.8)',
    border: 'rgba(244, 63, 94, 0.35)',
    text: '#FDF2F8',
    mutedText: '#A1A1AA',
    glowColor: 'rgba(244, 63, 94, 0.45)',
    badge: 'High-Tech Terminal'
  },
  'cosmic-galaxy': {
    id: 'cosmic-galaxy',
    name: 'Cosmic Galaxy',
    subtitle: 'Deep Space Nebula & Purple Starfield',
    accent: '#A855F7',
    secondary: '#6366F1',
    bg: '#060417',
    cardBg: 'rgba(18, 13, 46, 0.8)',
    border: 'rgba(168, 85, 247, 0.35)',
    text: '#FAF5FF',
    mutedText: '#A5B4FC',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    badge: 'Stellar & Nebula'
  },
  'aurora-glass': {
    id: 'aurora-glass',
    name: 'Aurora Glass',
    subtitle: 'Deep Blue Glass & Aurora Teal Glow',
    accent: '#14B8A6',
    secondary: '#06B6D4',
    bg: '#031726',
    cardBg: 'rgba(6, 37, 59, 0.75)',
    border: 'rgba(20, 184, 166, 0.35)',
    text: '#F0FDFA',
    mutedText: '#99F6E4',
    glowColor: 'rgba(20, 184, 166, 0.45)',
    badge: 'Frosted Glassmorphism'
  },
  'minimal-light': {
    id: 'minimal-light',
    name: 'Minimal Light',
    subtitle: 'White/Light Slate & Deep Indigo',
    accent: '#4F46E5',
    secondary: '#0284C7',
    bg: '#F8FAFC',
    cardBg: 'rgba(255, 255, 255, 0.95)',
    border: 'rgba(226, 232, 240, 1)',
    text: '#0F172A',
    mutedText: '#64748B',
    glowColor: 'rgba(79, 70, 229, 0.15)',
    badge: 'High-Contrast Clean'
  }
};

export const MODES = {
  'experience': {
    id: 'experience',
    name: 'Experience Mode',
    badge: 'Full Immersive 3D',
    description: 'Animated 3D neural sphere, interactive particles, floating glass cards, and holographic effects.'
  },
  'developer': {
    id: 'developer',
    name: 'Developer Mode',
    badge: 'CLI & Repos',
    description: 'Monospace terminal layout, live GitHub architecture dashboard, and code-level inspection.'
  },
  'ai': {
    id: 'ai',
    name: 'AI Mode',
    badge: 'Neural Network Environment',
    description: 'AI-inspired visual environment, synaptic neural connections, data points, and tensor representations.'
  },
  'minimal': {
    id: 'minimal',
    name: 'Minimal Mode',
    badge: 'Clean Professional',
    description: 'Streamlined academic presentation with fast loading and zero visual clutter.'
  },
  'performance': {
    id: 'performance',
    name: 'Performance Mode',
    badge: 'Ultra Fast & Static',
    description: 'Disabled heavy 3D rendering, reduced particles, static backgrounds, maximizing battery and frame rates.'
  }
};

const defaultSettings = {
  theme: 'neural-dark',
  mode: 'experience',
  enable3D: true,
  enableParticles: true,
  enableBgAnimation: true,
  enableSound: false,
  enableMouseInteraction: true,
  reducedMotion: false,
  animationIntensity: 'medium' // 'low' | 'medium' | 'high'
};

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return { ...defaultSettings, ...JSON.parse(stored) };
      }
    } catch {}
    return defaultSettings;
  });

  const [isThemeStudioOpen, setIsThemeStudioOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isModeSelectorOpen, setIsModeSelectorOpen] = useState(false);

  // Sync with audio manager
  useEffect(() => {
    soundManager.setEnabled(settings.enableSound);
  }, [settings.enableSound]);

  // Sync with HTML root classes and dataset
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-mode', settings.mode);
    
    // Remove previous theme classes
    Object.keys(THEMES).forEach(t => root.classList.remove(`theme-${t}`));
    root.classList.add(`theme-${settings.theme}`);

    if (settings.theme === 'minimal-light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [settings]);

  // Listen to prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches && !settings.reducedMotion) {
      setSettings(prev => ({ ...prev, reducedMotion: true }));
    }
  }, []);

  const setTheme = (themeId) => {
    if (!THEMES[themeId]) return;
    setSettings(prev => ({ ...prev, theme: themeId }));
    soundManager.playThemeSwitch();
  };

  const setMode = (modeId) => {
    if (!MODES[modeId]) return;
    setSettings(prev => {
      const updated = { ...prev, mode: modeId };
      // If switching to performance mode, adjust 3D toggles accordingly
      if (modeId === 'performance') {
        updated.enable3D = false;
        updated.enableParticles = false;
        updated.enableBgAnimation = false;
      } else if (modeId === 'minimal') {
        updated.enable3D = false;
        updated.enableParticles = false;
      } else if (modeId === 'experience' || modeId === 'ai') {
        updated.enable3D = true;
        updated.enableParticles = true;
        updated.enableBgAnimation = true;
      }
      return updated;
    });
    soundManager.playModeSwitch();
  };

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    soundManager.playClick();
  };

  const resetToDefault = () => {
    setSettings(defaultSettings);
    soundManager.playThemeSwitch();
  };

  const activeThemeConfig = THEMES[settings.theme] || THEMES['neural-dark'];
  const activeModeConfig = MODES[settings.mode] || MODES['experience'];

  return (
    <ThemeContext.Provider
      value={{
        ...settings,
        themeConfig: activeThemeConfig,
        modeConfig: activeModeConfig,
        setTheme,
        setMode,
        updateSetting,
        resetToDefault,
        isThemeStudioOpen,
        setIsThemeStudioOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        isModeSelectorOpen,
        setIsModeSelectorOpen,
        playClick: () => soundManager.playClick(),
        playHover: () => soundManager.playHover(),
        playExplosion: () => soundManager.playExplosion(),
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
