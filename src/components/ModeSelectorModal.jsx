import React from 'react';
import { useTheme, MODES } from '../context/ThemeContext';
import { Layers, Check, X, Terminal, Cpu, Sparkles, Feather, Gauge, ShieldCheck } from 'lucide-react';

export default function ModeSelectorModal() {
  const { 
    mode, 
    setMode, 
    themeConfig, 
    isModeSelectorOpen, 
    setIsModeSelectorOpen,
    playClick 
  } = useTheme();

  if (!isModeSelectorOpen) return null;

  const getModeIcon = (modeId) => {
    switch (modeId) {
      case 'experience':
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'developer':
        return <Terminal className="w-5 h-5 text-emerald-400" />;
      case 'ai':
        return <Cpu className="w-5 h-5 text-cyan-400" />;
      case 'minimal':
        return <Feather className="w-5 h-5 text-blue-400" />;
      case 'performance':
        return <Gauge className="w-5 h-5 text-amber-400" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-3xl rounded-3xl glass-card-elevated border shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: themeConfig.accent }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mode-selector-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
            >
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 id="mode-selector-title" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>Experience Mode Selector</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-800">
                  5 Modes
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Dynamically reconfigures layout, visual density, animations, and typography.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playClick();
              setIsModeSelectorOpen(false);
            }}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            aria-label="Close Mode Selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modes Grid */}
        <div className="space-y-3.5 mb-8">
          {Object.values(MODES).map((m) => {
            const isActive = mode === m.id;
            return (
              <div
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`p-4 sm:p-5 rounded-2xl cursor-pointer border transition-all duration-300 flex items-start sm:items-center justify-between gap-4 group ${
                  isActive 
                    ? 'ring-2 ring-purple-500 scale-[1.01] bg-slate-800/90 shadow-xl' 
                    : 'bg-slate-900/70 hover:bg-slate-800/50 hover:border-slate-700'
                }`}
                style={{
                  borderColor: isActive ? themeConfig.accent : 'rgba(255, 255, 255, 0.08)'
                }}
              >
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                    {getModeIcon(m.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-bold text-white text-base group-hover:text-purple-300 transition-colors">
                        {m.name}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                        {m.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  {isActive ? (
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1 text-white shadow-md"
                      style={{ backgroundColor: themeConfig.accent }}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>CURRENT</span>
                    </span>
                  ) : (
                    <button 
                      className="px-3 py-1 rounded-lg text-xs font-mono text-slate-400 hover:text-white bg-slate-950 border border-slate-800"
                    >
                      Activate
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Switching modes alters actual components and rendering pipeline</span>
          </div>

          <button
            onClick={() => {
              playClick();
              setIsModeSelectorOpen(false);
            }}
            className="w-full sm:w-auto px-6 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-105"
            style={{ backgroundColor: themeConfig.accent }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
