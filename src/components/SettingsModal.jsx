import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { 
  Sliders, 
  X, 
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  MousePointer, 
  Activity, 
  Sparkles, 
  RotateCcw,
  Zap,
  ShieldCheck
} from 'lucide-react';

export default function SettingsModal() {
  const { 
    enable3D, 
    enableParticles, 
    enableBgAnimation, 
    enableSound, 
    enableMouseInteraction, 
    reducedMotion, 
    animationIntensity,
    themeConfig,
    updateSetting,
    resetToDefault,
    isSettingsOpen,
    setIsSettingsOpen,
    playClick
  } = useTheme();

  if (!isSettingsOpen) return null;

  const toggleItems = [
    {
      key: 'enable3D',
      title: '3D Animations & WebGL',
      description: 'Renders the neural sphere, 3D floating skill artifacts, and 3D card tilt matrices.',
      value: enable3D,
      icon: <Sparkles className="w-5 h-5 text-purple-400" />
    },
    {
      key: 'enableParticles',
      title: 'Interactive Particle Network',
      description: 'Enables background starry particles, synaptic sparks, and dynamic interaction bursts.',
      value: enableParticles,
      icon: <Zap className="w-5 h-5 text-blue-400" />
    },
    {
      key: 'enableBgAnimation',
      title: 'Background Drifting Geometry',
      description: 'Animates floating wireframe icosahedrons, toruses, and geometric shapes.',
      value: enableBgAnimation,
      icon: <Activity className="w-5 h-5 text-cyan-400" />
    },
    {
      key: 'enableSound',
      title: 'Futuristic Sound Effects',
      description: 'Web Audio API synthesized sound cues on clicks, hovers, theme switching, and mode changes.',
      value: enableSound,
      icon: enableSound ? <Volume2 className="w-5 h-5 text-emerald-400" /> : <VolumeX className="w-5 h-5 text-slate-500" />
    },
    {
      key: 'enableMouseInteraction',
      title: 'Mouse Parallax & Tilt Interactions',
      description: 'Camera and 3D objects tilt in real time relative to cursor coordinates.',
      value: enableMouseInteraction,
      icon: <MousePointer className="w-5 h-5 text-amber-400" />
    },
    {
      key: 'reducedMotion',
      title: 'Reduced Motion Mode',
      description: 'Slows down and damps all rotations, pulses, and transitions for accessibility.',
      value: reducedMotion,
      icon: <EyeOff className="w-5 h-5 text-rose-400" />
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-2xl rounded-3xl glass-card-elevated border shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        style={{ borderColor: themeConfig.accent }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div 
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
            >
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 id="settings-title" className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <span>Experience Settings</span>
                <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800">
                  Custom Controls
                </span>
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Fine-tune performance, rendering intensity, and interactive audio feedback.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              playClick();
              setIsSettingsOpen(false);
            }}
            className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
            aria-label="Close Settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Animation Intensity Segmented Control */}
        <div className="mb-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-bold text-white text-sm">Animation Intensity</h4>
              <p className="text-xs text-slate-400 font-mono">Controls speed and particle density.</p>
            </div>
            <span 
              className="text-xs font-mono font-bold uppercase px-2 py-0.5 rounded"
              style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
            >
              {animationIntensity}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-3">
            {['low', 'medium', 'high'].map((lvl) => (
              <button
                key={lvl}
                onClick={() => updateSetting('animationIntensity', lvl)}
                className={`py-2 px-3 rounded-xl text-xs font-mono font-bold uppercase transition-all ${
                  animationIntensity === lvl
                    ? 'text-white shadow-md'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
                style={{
                  backgroundColor: animationIntensity === lvl ? themeConfig.accent : undefined
                }}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Toggle Switches */}
        <div className="space-y-3 mb-8">
          {toggleItems.map((item) => (
            <div
              key={item.key}
              onClick={() => updateSetting(item.key, !item.value)}
              className="p-4 rounded-2xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between gap-4 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-snug">{item.description}</p>
                </div>
              </div>

              {/* Toggle pill */}
              <div 
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 flex items-center ${
                  item.value ? 'bg-purple-600 justify-end' : 'bg-slate-800 justify-start'
                }`}
                style={{
                  backgroundColor: item.value ? themeConfig.accent : undefined
                }}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </div>
            </div>
          ))}
        </div>

        {/* Footer info & Reset */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs font-mono">
          <button
            onClick={resetToDefault}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-medium text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Settings</span>
          </button>

          <button
            onClick={() => {
              playClick();
              setIsSettingsOpen(false);
            }}
            className="w-full sm:w-auto px-6 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-105"
            style={{ backgroundColor: themeConfig.accent }}
          >
            Apply & Save
          </button>
        </div>
      </div>
    </div>
  );
}
