import React from 'react';
import { personalInfo, learningJourney } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import { 
  GraduationCap, 
  Compass, 
  Terminal, 
  Target, 
  Clock, 
  CheckCircle2, 
  BookOpen, 
  Code2, 
  Award,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export default function About() {
  const { themeConfig, playClick, playHover } = useTheme();

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with S&AI Evaluation Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono mb-3 border"
              style={{
                backgroundColor: `${themeConfig.accent}20`,
                borderColor: `${themeConfig.accent}50`,
                color: themeConfig.accent
              }}
            >
              <span>Section 1 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-purple-400" />
              <span className="font-bold text-white">Weight: 1 Mark</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              About Me & Academic Profile
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Academic background, engineering philosophy, and ongoing trajectory at Newton School of Technology.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 glass-panel px-3 py-2 rounded-lg">
            <span className="text-emerald-400 font-bold">STATUS:</span>
            <span>First Year B.Tech • Class of 2030</span>
          </div>
        </div>

        {/* Top Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Academic Foundation Card */}
          <div className="p-6 rounded-2xl glass-panel shadow-md flex flex-col justify-between">
            <div>
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center border mb-5"
                style={{
                  backgroundColor: `${themeConfig.accent}20`,
                  borderColor: `${themeConfig.accent}50`,
                  color: themeConfig.accent
                }}
              >
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Degree & University</h3>
              <div className="space-y-1.5 text-sm text-slate-300">
                <p className="font-semibold text-slate-100">{personalInfo.degree}</p>
                <p className="text-purple-300 font-mono text-xs">{personalInfo.branch}</p>
                <p className="text-slate-400 text-xs">{personalInfo.institution}</p>
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Current Status:</span>
                  <span className="text-emerald-400 font-semibold">{personalInfo.academicYear}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Graduation:</span>
                  <span className="text-slate-200">{personalInfo.graduationYear}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Focus Card */}
          <div className="p-6 rounded-2xl glass-panel shadow-md flex flex-col justify-between">
            <div>
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center border mb-5"
                style={{
                  backgroundColor: `${themeConfig.secondary}20`,
                  borderColor: `${themeConfig.secondary}50`,
                  color: themeConfig.secondary
                }}
              >
                <Terminal className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Technical Core</h3>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                Grounding in Unix/Linux operating systems, Python programming, and command-line test suites.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'Git Internals', 'Linux / POSIX', 'Test Automation', 'CLI Engineering'].map((item) => (
                  <span key={item} className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/80">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Career Objective Card */}
          <div className="p-6 rounded-2xl glass-panel shadow-md flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Career Objective</h3>
              <p className="text-sm text-slate-300 mb-4 leading-relaxed">
                Committed to becoming an <span className="text-cyan-300 font-semibold">AI/ML Engineer</span>, combining rigorous mathematical intuition with scalable systems engineering.
              </p>
              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-xs font-mono text-slate-400">
                Target: Applied Deep Learning, Mathematical Optimization, and Open-Source AI tooling.
              </div>
            </div>
          </div>

        </div>

        {/* Narrative Section */}
        <div className="p-8 rounded-2xl glass-card-elevated border relative overflow-hidden mb-16 shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex items-center gap-2 mb-4 text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold">
            <BookOpen className="w-4 h-4" />
            <span>Professional Statement</span>
          </div>

          <blockquote className="text-lg sm:text-xl font-medium text-slate-200 leading-relaxed italic border-l-4 border-purple-500 pl-4 py-1">
            "{personalInfo.aboutMe}"
          </blockquote>

          <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Verified Student Identity
              </span>
              <span>•</span>
              <span>NST Student ID Verified</span>
            </div>
            <a 
              href="#contributions" 
              onClick={playClick}
              className="text-purple-400 hover:text-purple-300 flex items-center gap-1 font-semibold"
            >
              <span>Explore S&AI Contributions (3 Marks)</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Learning Journey Timeline */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-purple-400" />
                <span>Learning Journey & Engineering Milestones</span>
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                Progression from computing fundamentals to Git internals, quantitative analytics, and AI/ML.
              </p>
            </div>
          </div>

          <div className="relative border-l-2 border-slate-800 ml-4 md:ml-6 space-y-8 pb-4">
            {learningJourney.map((item, idx) => (
              <div key={idx} className="relative pl-6 md:pl-8 group">
                {/* Timeline Dot */}
                <div 
                  className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 transition-all shadow-sm group-hover:scale-125"
                  style={{ borderColor: themeConfig.accent }}
                />

                <div className="p-5 rounded-xl glass-panel hover:border-slate-600 transition-colors">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span 
                      className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded border"
                      style={{
                        backgroundColor: `${themeConfig.accent}20`,
                        borderColor: `${themeConfig.accent}50`,
                        color: themeConfig.accent
                      }}
                    >
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {item.institution}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.skillsGained.map((skill, sIdx) => (
                      <span key={sIdx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-950 text-slate-400 border border-slate-800">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
