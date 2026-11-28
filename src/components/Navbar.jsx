import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Menu, X, Terminal, Award, BookOpen, Layers, Send, ExternalLink, Code } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Navbar({ activeSection, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}`;
      setScrollProgress(Number(scroll));
      setScrolled(totalScroll > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about', badge: '1 Mark' },
    { name: 'Skills', href: '#skills', id: 'skills', badge: '1.5 Marks' },
    { name: 'Contributions', href: '#contributions', id: 'contributions', badge: '3 Marks', highlight: true },
    { name: 'Projects', href: '#projects', id: 'projects', badge: '2.5 Marks' },
    { name: 'Education', href: '#education', id: 'education', badge: '1 Mark' },
    { name: 'Contact', href: '#contact', id: 'contact', badge: '1 Mark' },
  ];

  const handleNavClick = (href, id) => {
    setIsOpen(false);
    if (onNavigate) {
      onNavigate(id);
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 z-50 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin="0"
        aria-valuemax="100"
      />

      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40' 
          : 'bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Brand Logo */}
            <a 
              href="#home" 
              className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-purple-500 rounded-lg p-1"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center font-mono font-bold text-white shadow-md shadow-purple-500/20 group-hover:scale-105 transition-transform">
                PM
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors flex items-center gap-1.5 text-base sm:text-lg">
                  {personalInfo.name}
                  <span className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono font-semibold bg-purple-950/80 text-purple-300 border border-purple-800/60 rounded">
                    S&AI
                  </span>
                </span>
                <span className="text-[11px] font-mono text-slate-400 -mt-0.5">
                  NST • AI/ML Track
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavClick(item.href, item.id)}
                    className={`relative px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      isActive 
                        ? 'text-white bg-slate-800/90 shadow-sm border border-slate-700' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    } ${item.highlight ? 'border border-purple-500/30' : ''}`}
                  >
                    <span>{item.name}</span>
                    {item.highlight && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Right Quick Actions */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all hover:border-slate-600 focus:ring-2 focus:ring-purple-500"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-3.5 h-3.5 text-slate-300" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href="#terminal"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-purple-200 bg-purple-950/50 hover:bg-purple-900/50 border border-purple-700/50 transition-all hover:border-purple-500 focus:ring-2 focus:ring-purple-500"
              >
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                <span>CLI Terminal</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center gap-2">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
                aria-label="GitHub"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                aria-expanded={isOpen}
                aria-label="Toggle Navigation Menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-2 pb-6 space-y-1 shadow-2xl">
            <div className="px-3 py-2 mb-2 bg-purple-950/40 border border-purple-800/40 rounded-lg text-xs text-purple-200 font-mono flex items-center justify-between">
              <span>S&AI Academic Evaluation</span>
              <span className="font-bold text-purple-300">10 Marks Total</span>
            </div>
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => handleNavClick(item.href, item.id)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'bg-purple-600 text-white font-semibold' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span>{item.name}</span>
                  {item.highlight && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                      Core S&AI
                    </span>
                  )}
                </div>
                {item.badge && (
                  <span className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-900 border border-slate-700">
                    {item.badge}
                  </span>
                )}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-800 flex gap-2">
              <a
                href="#terminal"
                onClick={() => setIsOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium bg-purple-950/60 border border-purple-700/60 text-purple-300 hover:bg-purple-900"
              >
                <Terminal className="w-4 h-4" />
                <span>Terminal</span>
              </a>
              <a
                href={personalInfo.saiRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium bg-blue-950/60 border border-blue-700/60 text-blue-300 hover:bg-blue-900"
              >
                <Code className="w-4 h-4" />
                <span>S&AI Repo</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
