import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import HeroNeuralSphere from './3d/HeroNeuralSphere';
import GithubIcon from './GithubIcon';
import { 
  ArrowRight, 
  GitBranch, 
  Terminal, 
  Mail, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  ChevronDown,
  Layers,
  Zap,
  Award
} from 'lucide-react';

export default function Hero() {
  const { themeConfig, mode, playClick, playHover } = useTheme();

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern"
    >
      {/* Background Ambient Glow Circles */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-[140px] pointer-events-none transition-all duration-700" 
        style={{ backgroundColor: `${themeConfig.accent}20` }}
      />
      <div 
        className="absolute bottom-10 right-10 w-[420px] h-[420px] rounded-full blur-[120px] pointer-events-none transition-all duration-700" 
        style={{ backgroundColor: `${themeConfig.secondary}15` }}
      />

      <div className="max-w-6xl mx-auto w-full text-center relative z-10 flex flex-col items-center">
        
        {/* Top Neural Dimension Branding & Academic Evaluation Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          <div 
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border shadow-inner backdrop-blur-md"
            style={{ 
              backgroundColor: 'var(--theme-surface)', 
              borderColor: themeConfig.border 
            }}
          >
            <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: themeConfig.accent }} />
            <span className="text-xs font-mono font-bold tracking-widest text-white uppercase">
              NEURAL DIMENSION
            </span>
            <span className="text-slate-400 font-mono text-xs">•</span>
            <span className="text-xs font-mono" style={{ color: themeConfig.secondary }}>
              THE DIGITAL MIND
            </span>
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>NST • S&AI Evaluation (10 Marks Total)</span>
          </div>
        </div>

        {/* 3D Neural Sphere Interactive Centerpiece */}
        <div className="w-full my-2">
          <HeroNeuralSphere />
        </div>

        {/* Student Name */}
        <div className="mt-4 mb-2">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.35em] text-slate-400 font-bold">
            {personalInfo.name}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          Building Today.{' '}
          <span 
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: `linear-gradient(135deg, ${themeConfig.accent}, ${themeConfig.secondary}, #FFFFFF)`
            }}
          >
            Innovating Tomorrow.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl font-semibold text-slate-200 mb-3 max-w-3xl">
          {personalInfo.subtitle}
        </p>

        {/* Supporting Text */}
        <p className="text-sm sm:text-base text-slate-400 mb-8 max-w-2xl leading-relaxed">
          {personalInfo.supportingText}
        </p>

        {/* Hero Call to Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <a
            href="#projects"
            onClick={playClick}
            onMouseEnter={playHover}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white shadow-lg transition-all hover:scale-105 active:scale-95"
            style={{
              background: `linear-gradient(135deg, ${themeConfig.accent}, ${themeConfig.secondary})`,
              boxShadow: `0 8px 25px -5px ${themeConfig.glowColor}`
            }}
          >
            <span>Explore 3D Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contributions"
            onClick={playClick}
            onMouseEnter={playHover}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/90 hover:bg-slate-800 text-slate-200 border transition-all hover:scale-105 shadow-md"
            style={{ borderColor: `${themeConfig.accent}60` }}
          >
            <GitBranch className="w-4 h-4" style={{ color: themeConfig.accent }} />
            <span>S&AI Contributions</span>
            <span 
              className="px-2 py-0.5 text-[11px] font-mono rounded font-bold"
              style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
            >
              10 Tasks
            </span>
          </a>

          <a
            href="#contact"
            onClick={playClick}
            onMouseEnter={playHover}
            className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80 hover:border-slate-500 transition-all"
          >
            <Mail className="w-4 h-4 text-cyan-400" />
            <span>Contact Parth</span>
          </a>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            onMouseEnter={playHover}
            className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-mono text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80 hover:text-white transition-all"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4 text-slate-200" />
            <span>mohindrooparth-byte</span>
          </a>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 w-full max-w-4xl text-left">
          <div className="p-4 rounded-xl glass-panel">
            <div className="flex items-center gap-2 text-xs font-mono mb-1" style={{ color: themeConfig.accent }}>
              <Cpu className="w-3.5 h-3.5" />
              <span>Degree Track</span>
            </div>
            <p className="text-sm font-semibold text-white">B.Tech CSE (AI & ML)</p>
            <p className="text-xs text-slate-400">Class of 2030 • 1st Year</p>
          </div>

          <div className="p-4 rounded-xl glass-panel">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
              <GitBranch className="w-3.5 h-3.5" />
              <span>S&AI Open Source</span>
            </div>
            <p className="text-sm font-semibold text-white">write-yourself-a-git</p>
            <p className="text-xs text-slate-400">10 Git Tasks Documented</p>
          </div>

          <div className="p-4 rounded-xl glass-panel">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
              <Award className="w-3.5 h-3.5" />
              <span>Quantitative Gold</span>
            </div>
            <p className="text-sm font-semibold text-white">WorldQuant BRAIN</p>
            <p className="text-xs text-slate-400">Gold Award • 28 Oct 2026</p>
          </div>

          <div className="p-4 rounded-xl glass-panel">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>Core Foundation</span>
            </div>
            <p className="text-sm font-semibold text-white">Python, Linux & Git</p>
            <p className="text-xs text-slate-400">CLI & Automated Testing</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <a 
          href="#about"
          className="mt-12 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span className="text-[11px] font-mono uppercase tracking-wider">Scroll down to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
