import React from 'react';
import { personalInfo } from '../data/portfolioData';
import GithubIcon from './GithubIcon';
import { 
  ArrowRight, 
  GitBranch, 
  Terminal, 
  Mail, 
  Code2, 
  ShieldCheck, 
  Sparkles, 
  Cpu, 
  ChevronDown 
} from 'lucide-react';

export default function Hero() {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern"
    >
      {/* Background Ambient Glow Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full text-center relative z-10 flex flex-col items-center">
        
        {/* Academic Evaluation & Track Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-inner mb-6 backdrop-blur-sm animate-pulse-subtle">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs font-mono font-medium text-slate-300">
            {personalInfo.institution} • S&AI Portfolio Evaluation
          </span>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
            10 Marks Rubric
          </span>
        </div>

        {/* Name Identification */}
        <div className="mb-2">
          <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-slate-400 font-semibold">
            {personalInfo.name}
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight sm:leading-none">
          Building Today.{' '}
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Innovating Tomorrow.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-2xl font-semibold text-slate-200 mb-4 max-w-3xl">
          {personalInfo.subtitle}
        </p>

        {/* Supporting Text */}
        <p className="text-base sm:text-lg text-slate-400 mb-10 max-w-2xl leading-relaxed">
          {personalInfo.supportingText}
        </p>

        {/* Hero Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-12">
          <a
            href="#projects"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-600/25 hover:shadow-purple-600/40 hover:-translate-y-0.5 transition-all focus:ring-2 focus:ring-purple-400"
          >
            <span>Explore My Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contributions"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-purple-500/40 hover:border-purple-400 hover:-translate-y-0.5 transition-all shadow-md focus:ring-2 focus:ring-purple-400"
          >
            <GitBranch className="w-4 h-4 text-purple-400" />
            <span>S&AI Contributions</span>
            <span className="px-1.5 py-0.5 text-[11px] font-mono rounded bg-purple-900/70 text-purple-200">
              10 Tasks
            </span>
          </a>

          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm bg-slate-900/60 hover:bg-slate-800 text-slate-300 border border-slate-700/80 hover:border-slate-500 transition-all focus:ring-2 focus:ring-slate-400"
          >
            <Mail className="w-4 h-4 text-blue-400" />
            <span>Contact Me</span>
          </a>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3.5 rounded-xl font-mono text-xs font-semibold bg-slate-900/60 hover:bg-slate-800 text-slate-300 border border-slate-700/80 hover:text-white transition-all focus:ring-2 focus:ring-slate-400"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4 text-slate-200" />
            <span>mohindrooparth-byte</span>
          </a>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 w-full max-w-4xl text-left">
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-1">
              <Cpu className="w-3.5 h-3.5" />
              <span>Degree Track</span>
            </div>
            <p className="text-sm font-semibold text-white">B.Tech CSE (AI & ML)</p>
            <p className="text-xs text-slate-400">Class of 2030 • 1st Year</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-400 mb-1">
              <GitBranch className="w-3.5 h-3.5" />
              <span>S&AI Open Source</span>
            </div>
            <p className="text-sm font-semibold text-white">write-yourself-a-git</p>
            <p className="text-xs text-slate-400">10 Git Tasks Documented</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Achievement</span>
            </div>
            <p className="text-sm font-semibold text-white">WorldQuant BRAIN</p>
            <p className="text-xs text-slate-400">Gold Award • 28 Oct 2026</p>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-1">
              <Terminal className="w-3.5 h-3.5" />
              <span>Core Foundation</span>
            </div>
            <p className="text-sm font-semibold text-white">Python, Linux & Git</p>
            <p className="text-xs text-slate-400">CLI & Automated Testing</p>
          </div>
        </div>

        {/* Scroll down indicator */}
        <div className="mt-12 flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors">
          <span className="text-[11px] font-mono uppercase tracking-wider">Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
