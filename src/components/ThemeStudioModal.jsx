import React from 'react';
import { useTheme, THEMES } from '../context/ThemeContext';
import { Palette, Check, RotateCcw, X, Sparkles, Moon, Sun, ShieldCheck } from 'lucide-react';

export default function ThemeStudioModal() {
  const { 
    theme, 
    setTheme, 
    themeConfig, 
    resetToDefault, 
    isThemeStudioOpen, 
    setIsThemeStudioOpen,
    playClick 
  } = useTheme();

  if (!isThemeStudioOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-3xl rounded-3xl glass-card-elevated border shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: themeConfig.accent }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="theme-studio-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
            >
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h3 id="theme-studio-title" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>Theme Studio</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800">
                  5 Visual Environments
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Switch color tokens, neural shaders, and aesthetic atmospheres in real time.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playClick();
              setIsThemeStudioOpen(false);
            }}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            aria-label="Close Theme Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {Object.values(THEMES).map((th) => {
            const isActive = theme === th.id;
            return (
              <div
                key={th.id}
                onClick={() => setTheme(th.id)}
                className={`p-5 rounded-2xl cursor-pointer border transition-all duration-300 relative group flex flex-col justify-between ${
                  isActive 
                    ? 'ring-2 ring-purple-500 scale-[1.02] shadow-xl' 
                    : 'hover:border-slate-600 hover:-translate-y-1'
                }`}
                style={{
                  backgroundColor: th.bg,
                  borderColor: isActive ? th.accent : 'rgba(255, 255, 255, 0.1)',
                  boxShadow: isActive ? `0 10px 25px -5px ${th.glowColor}` : undefined
                }}
              >
                {/* Active Checkmark Pill */}
                {isActive && (
                  <div 
                    className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold flex items-center gap-1 shadow-md"
                    style={{ backgroundColor: th.accent, color: '#FFFFFF' }}
                  >
                    <Check className="w-3 h-3" />
                    <span>ACTIVE</span>
                  </div>
                )}

                <div>
                  {/* Swatches preview bar */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: th.accent }} />
                    <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: th.secondary }} />
                    <span className="w-4 h-4 rounded-full border border-white/20 shadow-sm" style={{ backgroundColor: th.cardBg }} />
                    <span className="text-[10px] font-mono text-slate-400 ml-auto">{th.badge}</span>
                  </div>

                  <h4 
                    className="text-lg font-bold transition-colors"
                    style={{ color: th.text }}
                  >
                    {th.name}
                  </h4>
                  <p 
                    className="text-xs font-mono mt-1"
                    style={{ color: th.mutedText }}
                  >
                    {th.subtitle}
                  </p>
                </div>

                {/* Mini Preview Box */}
                <div 
                  className="mt-4 p-3 rounded-xl border flex items-center justify-between text-xs font-mono"
                  style={{ backgroundColor: th.cardBg, borderColor: th.border, color: th.text }}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: th.accent }} />
                    UI Preview
                  </span>
                  <span className="text-[11px]" style={{ color: th.secondary }}>
                    Contrast AAA
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info & Reset */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Theme choice automatically saved to localStorage</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetToDefault}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default</span>
            </button>

            <button
              onClick={() => {
                playClick();
                setIsThemeStudioOpen(false);
              }}
              className="px-5 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-105"
              style={{ backgroundColor: themeConfig.accent }}
            >
              Apply & Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
