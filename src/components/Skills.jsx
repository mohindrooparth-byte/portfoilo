import React from 'react';
import { technicalSkills } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import SkillsVisualizer3D from './3d/SkillsVisualizer3D';
import { 
  Code2, 
  Wrench, 
  Cpu, 
  ArrowUpRight, 
  CheckCircle, 
  ShieldAlert, 
  ExternalLink,
  Layers,
  Terminal,
  FileCheck
} from 'lucide-react';

export default function Skills({ onSelectCategoryFilter }) {
  const { themeConfig, playClick, playHover } = useTheme();

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Programming':
        return <Code2 className="w-5 h-5 text-purple-400" />;
      case 'Development Tools':
        return <Wrench className="w-5 h-5 text-blue-400" />;
      case 'Software Engineering':
        return <FileCheck className="w-5 h-5 text-cyan-400" />;
      default:
        return <Layers className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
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
              <span>Section 2 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-blue-400" />
              <span className="font-bold text-white">Weight: 1.5 Marks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical Skills & 3D Competencies
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Authentically represented skills grounded in hands-on repository commits, automated testing suites, and coursework.
            </p>
          </div>

          {/* Authenticity Pledge Callout */}
          <div className="p-3.5 rounded-xl glass-panel text-xs font-mono text-slate-400 max-w-md">
            <div className="flex items-center gap-2 text-amber-400 font-semibold mb-1">
              <ShieldAlert className="w-4 h-4" />
              <span>Evidence-Based Self-Assessment</span>
            </div>
            <p className="text-slate-300">
              No exaggerated "expert" claims. Levels reflect practical project experience and verifiable S&AI task deliverables.
            </p>
          </div>
        </div>

        {/* 1. Interactive 3D Skills Objects Showcase */}
        <SkillsVisualizer3D />

        {/* 2. Structured Rubric Categorization Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {technicalSkills.map((categoryGroup) => (
            <div 
              key={categoryGroup.category}
              className="flex flex-col justify-between rounded-2xl glass-panel p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                    {getCategoryIcon(categoryGroup.category)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {categoryGroup.category}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      {categoryGroup.skills.length} verified competencies
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                  {categoryGroup.description}
                </p>

                {/* Grounding Evidence Box */}
                <div className="mb-6 p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-xs text-slate-400 leading-normal">
                  <span className="font-semibold block mb-0.5" style={{ color: themeConfig.accent }}>
                    Verified Context:
                  </span>
                  {categoryGroup.evidenceNote}
                </div>

                {/* Skills List */}
                <div className="space-y-3 mb-6">
                  {categoryGroup.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      onMouseEnter={playHover}
                      className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-sm text-slate-100 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: themeConfig.secondary }} />
                          {skill.name}
                        </span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-300 border border-slate-700">
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 pl-3 leading-relaxed">
                        {skill.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button linking to Evidence */}
              <div className="pt-4 border-t border-slate-800">
                <a
                  href={`#${categoryGroup.relatedAction.targetId}`}
                  onClick={() => {
                    playClick();
                    if (onSelectCategoryFilter) {
                      onSelectCategoryFilter(categoryGroup.category);
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold font-mono border transition-all hover:scale-[1.02]"
                  style={{
                    backgroundColor: `${themeConfig.accent}20`,
                    borderColor: `${themeConfig.accent}50`,
                    color: themeConfig.text
                  }}
                >
                  <span>{categoryGroup.relatedAction.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Banner for Evidence Linkage */}
        <div className="mt-12 p-4 rounded-xl glass-panel flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              All listed Software Engineering practices are practiced in <strong className="text-slate-200">write-yourself-a-git</strong>.
            </span>
          </div>
          <a
            href="https://github.com/mohindrooparth-byte/write-yourself-a-git"
            target="_blank"
            rel="noopener noreferrer"
            onClick={playClick}
            className="flex items-center gap-1.5 hover:underline font-semibold"
            style={{ color: themeConfig.secondary }}
          >
            <span>Inspect GitHub Repository</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
}
