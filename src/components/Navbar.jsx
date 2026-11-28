import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { 
  Menu, 
  X, 
  Terminal, 
  Palette, 
  Layers, 
  Sliders, 
  Sparkles, 
  ExternalLink, 
  Code,
  Cpu,
  Feather,
  Gauge
} from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Navbar({ activeSection, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  const { 
    themeConfig, 
    modeConfig, 
    mode,
    setIsThemeStudioOpen, 
    setIsSettingsOpen, 
    setIsModeSelectorOpen,
    playClick,
    playHover
  } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0;
      setScrollProgress(scroll);
      setScrolled(totalScroll > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about', badge: '1M' },
    { name: 'Skills', href: '#skills', id: 'skills', badge: '1.5M' },
    { name: 'Contributions', href: '#contributions', id: 'contributions', badge: '3M', highlight: true },
    { name: 'Projects', href: '#projects', id: 'projects', badge: '2.5M' },
    { name: 'Education', href: '#education', id: 'education', badge: '1M' },
    { name: 'Contact', href: '#contact', id: 'contact', badge: '1M' }
  ];

  const handleNavClick = (href, id) => {
    setIsOpen(false);
    playClick();
    if (onNavigate) {
      onNavigate(id);
    }
  };

  const getModeIcon = () => {
    switch (mode) {
      case 'developer':
        return <Terminal className="w-3.5 h-3.5 text-emerald-400" />;
      case 'ai':
        return <Cpu className="w-3.5 h-3.5 text-cyan-400" />;
      case 'minimal':
        return <Feather className="w-3.5 h-3.5 text-blue-400" />;
      case 'performance':
        return <Gauge className="w-3.5 h-3.5 text-amber-400" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-purple-400" />;
    }
  };

  return (
    <>
      {/* Scroll Laser Reading Progress */}
      <div 
        className="fixed top-0 left-0 h-1 z-50 transition-all duration-150 pointer-events-none"
        style={{ 
          width: `${scrollProgress}%`,
          background: `linear-gradient(90deg, ${themeConfig.accent}, ${themeConfig.secondary})`
        }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'glass-card-elevated shadow-xl border-b' 
          : 'bg-transparent border-b border-transparent'
      }`}
      style={{
        borderColor: scrolled ? themeConfig.border : 'transparent'
      }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            
            {/* Brand Logo & Digital Mind Title */}
            <a 
              href="#home" 
              onClick={() => handleNavClick('#home', 'home')}
              onMouseEnter={playHover}
              className="flex items-center gap-3 group focus:outline-none rounded-lg p-1"
            >
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-white shadow-lg transition-transform group-hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${themeConfig.accent}, ${themeConfig.secondary})`
                }}
              >
                PM
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors flex items-center gap-1.5 text-sm sm:text-base">
                  {personalInfo.name}
                  <span 
                    className="hidden sm:inline-block px-1.5 py-0.2 text-[9px] font-mono font-bold rounded"
                    style={{ backgroundColor: `${themeConfig.accent}30`, color: themeConfig.accent, border: `1px solid ${themeConfig.accent}60` }}
                  >
                    NEURAL
                  </span>
                </span>
                <span className="text-[10px] font-mono text-slate-400 -mt-0.5">
                  THE DIGITAL MIND • NST
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavClick(item.href, item.id)}
                    onMouseEnter={playHover}
                    className={`relative px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      isActive 
                        ? 'text-white bg-slate-800/90 shadow-sm border border-slate-700' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.badge && (
                      <span className="text-[10px] px-1 py-0.2 rounded bg-slate-900/90 text-slate-400 border border-slate-700/60">
                        {item.badge}
                      </span>
                    )}
                    {item.highlight && (
                      <span 
                        className="inline-block w-1.5 h-1.5 rounded-full animate-ping" 
                        style={{ backgroundColor: themeConfig.accent }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Action Bar: Theme Studio, Mode Selector, Settings & GitHub */}
            <div className="flex items-center gap-2">
              
              {/* Theme Studio Trigger */}
              <button
                onClick={() => {
                  playClick();
                  setIsThemeStudioOpen(true);
                }}
                onMouseEnter={playHover}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all hover:scale-105 active:scale-95 border"
                style={{
                  backgroundColor: `${themeConfig.accent}18`,
                  borderColor: `${themeConfig.accent}50`,
                  color: 'var(--theme-text)'
                }}
                title="Open Theme Studio (5 Themes)"
                aria-label="Theme Studio"
              >
                <Palette className="w-3.5 h-3.5" style={{ color: themeConfig.accent }} />
                <span className="hidden md:inline">Theme Studio</span>
              </button>

              {/* Mode Selector Trigger */}
              <button
                onClick={() => {
                  playClick();
                  setIsModeSelectorOpen(true);
                }}
                onMouseEnter={playHover}
                className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all hover:scale-105 active:scale-95 border bg-slate-900/80 border-slate-700 hover:border-slate-600"
                title="Switch Experience Mode (5 Modes)"
                aria-label="Mode Selector"
              >
                {getModeIcon()}
                <span className="hidden lg:inline">{modeConfig.name}</span>
                <span className="lg:hidden text-[10px] font-bold uppercase">{mode}</span>
              </button>

              {/* Settings Gear Icon */}
              <button
                onClick={() => {
                  playClick();
                  setIsSettingsOpen(true);
                }}
                onMouseEnter={playHover}
                className="p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors"
                title="Experience Customization Settings"
                aria-label="Settings"
              >
                <Sliders className="w-4 h-4 text-slate-300" />
              </button>

              {/* GitHub Link */}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-mono text-slate-300 bg-slate-900/80 hover:bg-slate-800 border border-slate-700 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5 text-slate-300" />
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => {
                  playClick();
                  setIsOpen(!isOpen);
                }}
                className="xl:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900/80 border border-slate-700"
                aria-expanded={isOpen}
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="xl:hidden glass-card-elevated border-b px-4 pt-3 pb-6 space-y-2 shadow-2xl animate-fadeIn"
               style={{ borderColor: themeConfig.border }}>
            <div className="px-3 py-2 mb-2 rounded-xl text-xs font-mono flex items-center justify-between border"
                 style={{ backgroundColor: `${themeConfig.accent}20`, borderColor: `${themeConfig.accent}40`, color: themeConfig.accent }}>
              <span>S&AI Practicum Evaluation</span>
              <span className="font-bold">10 Marks Rubric</span>
            </div>

            {/* Nav list */}
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.href, item.id)}
                className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'text-white font-semibold shadow-md' 
                    : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                }`}
                style={{
                  backgroundColor: activeSection === item.id ? themeConfig.accent : undefined
                }}
              >
                <div className="flex items-center gap-2 font-mono">
                  <span>{item.name}</span>
                  {item.highlight && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-purple-950 text-purple-200 border border-purple-800">
                      Core 3M
                    </span>
                  )}
                </div>
                {item.badge && (
                  <span className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}

            {/* Quick buttons */}
            <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsThemeStudioOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-mono font-semibold bg-slate-900 border border-slate-800 text-slate-200 hover:text-white"
              >
                <Palette className="w-4 h-4" style={{ color: themeConfig.accent }} />
                <span>Theme Studio</span>
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsModeSelectorOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-mono font-semibold bg-slate-900 border border-slate-800 text-slate-200 hover:text-white"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Mode: {mode}</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
