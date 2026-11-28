import React, { useState } from 'react';
import { featuredProjects, personalInfo } from '../data/portfolioData';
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
  FileText
} from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 text-xs font-mono mb-3">
              <span>Section 4 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-cyan-400" />
              <span className="font-bold text-white">Weight: 2.5 Marks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Technical Projects
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              In-depth technical problem statements, architectural approaches, verified stacks, and individual engineering contributions.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
            <span>Minimum 2 Technical Projects Fully Documented</span>
          </div>
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {featuredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all p-7 shadow-xl hover:shadow-2xl relative"
            >
              <div>
                {/* Project Header Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                    {project.type}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-purple-950/80 text-purple-300 border border-purple-800/60">
                    {project.badge}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">
                  {project.title}
                </h3>

                {/* Problem Statement */}
                <div className="mb-4">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold mb-1">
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

                {/* Tech Stack Chips (Strictly actual tools) */}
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
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-slate-300" />
                  <span>GitHub Repository</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-mono font-semibold bg-purple-950/60 hover:bg-purple-900/60 text-purple-300 border border-purple-800/60 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-purple-400" />
                  <span>View Documentation</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Project Distinction Note */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>
            <strong className="text-slate-200">Engineering Taxonomy:</strong> Academic coursework & open-source repository contributions are cleanly decoupled from independent web applications.
          </span>
          <span className="text-purple-400">Modular Extensibility</span>
        </div>

      </div>

      {/* Project Documentation Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-slate-900 border border-slate-700 p-6 shadow-2xl relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                {selectedProject.type}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">
              {selectedProject.title} — Architectural Specification
            </h3>

            <div className="space-y-4 text-sm text-slate-300">
              <div>
                <h4 className="font-mono text-xs text-purple-400 font-semibold uppercase mb-1">Architecture Overview:</h4>
                <p className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs leading-relaxed">
                  {selectedProject.architectureApproach}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-blue-400 font-semibold uppercase mb-1">Individual Contribution Breakdown:</h4>
                <p className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs leading-relaxed">
                  {selectedProject.individualContribution}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs text-cyan-400 font-semibold uppercase mb-1">Technologies & Libraries:</h4>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {selectedProject.techStack.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded text-xs font-mono bg-slate-800 text-slate-200 border border-slate-700">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs text-slate-400 font-semibold uppercase mb-1">Repository Link:</h4>
                <a
                  href={selectedProject.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline font-mono text-xs flex items-center gap-1.5"
                >
                  <span>{selectedProject.githubRepo}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-mono bg-slate-800 hover:bg-slate-700 text-white"
              >
                Close Documentation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
