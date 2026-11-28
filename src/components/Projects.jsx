import React, { useState } from 'react';
import { featuredProjects, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import TiltGlassCard from './3d/TiltGlassCard';
import GithubIcon from './GithubIcon';
import { 
  FolderGit2, 
  ExternalLink, 
  Code2, 
  CheckCircle2, 
  Layers, 
  BookOpen, 
  Sparkles, 
  ArrowRight, 
  X,
  FileText,
  Activity,
  Maximize2
} from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const { themeConfig, playClick, playHover } = useTheme();

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono mb-3 border"
              style={{
                backgroundColor: `${themeConfig.secondary}15`,
                borderColor: `${themeConfig.secondary}40`,
                color: themeConfig.secondary
              }}
            >
              <span>Section 4 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span className="font-bold text-white">Weight: 2.5 Marks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured 3D Technical Projects
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              In-depth technical problem statements, architectural approaches, verified stacks, and individual engineering contributions.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 glass-panel px-3 py-2 rounded-lg flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: themeConfig.accent }} />
            <span>Mouse 3D Tilt • Laser Connections Active</span>
          </div>
        </div>

        {/* Animated Connecting Neural Line SVG between Projects */}
        <div className="relative mb-8">
          <div className="hidden lg:block absolute -top-4 left-1/4 right-1/4 h-8 pointer-events-none z-10">
            <svg className="w-full h-full" viewBox="0 0 400 30" fill="none">
              <path
                d="M 20 15 C 100 0, 300 30, 380 15"
                stroke={themeConfig.accent}
                strokeWidth="2"
                strokeDasharray="6 4"
                className="animate-pulse"
                opacity="0.7"
              />
              <circle cx="20" cy="15" r="4" fill={themeConfig.secondary} />
              <circle cx="200" cy="15" r="5" fill={themeConfig.accent} className="animate-ping" />
              <circle cx="380" cy="15" r="4" fill={themeConfig.secondary} />
            </svg>
          </div>

          {/* 3D Floating Tilt Glass Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <TiltGlassCard
                key={project.id}
                className="flex flex-col justify-between rounded-2xl glass-panel p-7 shadow-xl hover:shadow-2xl transition-all"
              >
                <div>
                  {/* Project Header Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {project.type}
                    </span>
                    <span 
                      className="text-[11px] font-mono px-2 py-0.5 rounded font-bold"
                      style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Problem Statement */}
                  <div className="mb-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider font-semibold mb-1" style={{ color: themeConfig.accent }}>
                      Problem Statement:
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                      {project.problemStatement}
                    </p>
                  </div>

                  {/* Solution Overview */}
                  <div className="mb-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-semibold mb-1">
                      Solution Overview:
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                      {project.solutionOverview}
                    </p>
                  </div>

                  {/* Architecture Approach */}
                  <div className="mb-4">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-semibold mb-1">
                      Architecture & Implementation:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
                      {project.architectureApproach}
                    </p>
                  </div>

                  {/* Individual Contribution */}
                  <div className="mb-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold mb-1">
                      My Individual Contribution:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-emerald-950/20 p-3.5 rounded-xl border border-emerald-900/30">
                      {project.individualContribution}
                    </p>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Verified Technology Stack:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features Bullet List */}
                  <div className="mb-6">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-300 pl-1">
                      {project.keyFeatures.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={project.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={playClick}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
                  >
                    <GithubIcon className="w-4 h-4 text-slate-300" />
                    <span>GitHub Repository</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>

                  <button
                    onClick={() => {
                      playClick();
                      setSelectedProject(project);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold border transition-all hover:scale-105"
                    style={{
                      backgroundColor: `${themeConfig.accent}20`,
                      borderColor: `${themeConfig.accent}50`,
                      color: themeConfig.text
                    }}
                  >
                    <Maximize2 className="w-3.5 h-3.5" style={{ color: themeConfig.accent }} />
                    <span>Expand Card 3D</span>
                  </button>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </div>

        {/* Smooth Expanded Card Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div 
              className="w-full max-w-3xl rounded-3xl glass-card-elevated border p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl relative"
              style={{ borderColor: themeConfig.accent }}
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-1">
                    {selectedProject.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    playClick();
                    setSelectedProject(null);
                  }}
                  className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs font-sans text-slate-300">
                <div>
                  <h4 className="font-mono text-purple-300 uppercase font-bold mb-1">Problem Statement:</h4>
                  <p className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 leading-relaxed">
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-blue-300 uppercase font-bold mb-1">Architecture Overview:</h4>
                  <p className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 leading-relaxed">
                    {selectedProject.architectureApproach}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-emerald-300 uppercase font-bold mb-1">Individual Contribution:</h4>
                  <p className="bg-emerald-950/20 p-3 rounded-xl border border-emerald-900/30 leading-relaxed">
                    {selectedProject.individualContribution}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-cyan-300 uppercase font-bold mb-2">Technology Stack:</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((tech) => (
                      <span key={tech} className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end gap-3">
                <a
                  href={selectedProject.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-mono font-bold text-white shadow-md"
                  style={{ backgroundColor: themeConfig.accent }}
                >
                  <FolderGit2 className="w-4 h-4" />
                  <span>Open GitHub Repository</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
