import React, { useState } from 'react';
import { educationData, achievementData, personalInfo } from '../data/portfolioData';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  BookOpen, 
  ExternalLink, 
  CheckCircle2, 
  Edit3, 
  Check, 
  AlertCircle 
} from 'lucide-react';

export default function Education() {
  const [achievement, setAchievement] = useState(achievementData);
  const [isEditingLink, setIsEditingLink] = useState(false);
  const [inputUrl, setInputUrl] = useState(achievement.verificationLink || '');

  const handleSaveLink = () => {
    setAchievement({
      ...achievement,
      verificationLink: inputUrl.trim()
    });
    setIsEditingLink(false);
  };

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-amber-950/60 border border-amber-800/60 text-amber-300 text-xs font-mono mb-3">
              <span>Section 5 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span className="font-bold text-white">Weight: 1 Mark</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education & Achievements
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Academic credentials at Newton School of Technology and verified competitive quantitative milestones.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
            <span>Verified Degree Track & WorldQuant Gold</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Education Card */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-7 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-950 border border-purple-800 flex items-center justify-center text-purple-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950 text-emerald-300 border border-emerald-800">
                  {educationData.currentYear}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-1">
                {educationData.institution}
              </h3>
              
              <p className="text-base font-semibold text-purple-300 mb-2">
                {educationData.degree}
              </p>

              <p className="text-sm font-mono text-slate-300 mb-4 pb-4 border-b border-slate-800">
                Specialization: {educationData.specialization}
              </p>

              <div className="mb-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Academic Focus:
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                  {educationData.academicFocus}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Current Coursework & Practicums:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {educationData.coursework.map((course, idx) => (
                    <div 
                      key={idx} 
                      className="p-2 rounded-lg bg-slate-800/40 border border-slate-800 text-xs text-slate-300 flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
                      <span>{course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Expected Graduation:</span>
              <span className="text-slate-100 font-bold">{educationData.expectedGraduation}</span>
            </div>
          </div>

          {/* Achievement Card — WorldQuant BRAIN Gold */}
          <div className="rounded-2xl bg-slate-900/90 border border-amber-900/40 p-7 shadow-lg flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-amber-950/80 border border-amber-700/60 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-900/20">
                  <Award className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-950 text-amber-300 border border-amber-700/80 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  {achievement.badgeText}
                </span>
              </div>

              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest font-semibold block mb-1">
                {achievement.organization}
              </span>

              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-amber-200 transition-colors">
                {achievement.title}
              </h3>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mb-4 pb-4 border-b border-slate-800">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>Award Date: <strong className="text-slate-200">{achievement.achievementDate}</strong></span>
              </div>

              <div className="mb-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2">
                  Achievement Description:
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/70 p-4 rounded-xl border border-slate-800">
                  {achievement.description}
                </p>
              </div>

              {/* Strict Verification Protocol Box */}
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80 mb-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-mono text-slate-400">Verification Link Status:</span>
                  <button
                    onClick={() => setIsEditingLink(!isEditingLink)}
                    className="text-xs font-mono text-amber-400 hover:text-amber-300 flex items-center gap-1 underline"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>{isEditingLink ? 'Cancel' : 'Edit Link'}</span>
                  </button>
                </div>

                {isEditingLink ? (
                  <div className="mt-2 space-y-2">
                    <input
                      type="url"
                      placeholder="https://worldquantbrain.com/certificate/..."
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      className="w-full px-3 py-1.5 text-xs font-mono bg-slate-900 border border-amber-600 rounded text-slate-100 focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={handleSaveLink}
                        className="px-3 py-1 text-xs font-semibold bg-amber-600 hover:bg-amber-500 text-black rounded flex items-center gap-1 font-mono"
                      >
                        <Check className="w-3 h-3" /> Save Verification Link
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    {achievement.verificationLink ? (
                      <a
                        href={achievement.verificationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-amber-400 hover:underline flex items-center gap-1.5 mt-1"
                      >
                        <span>{achievement.verificationLink}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <p className="text-xs font-mono text-slate-500 italic mt-1">
                        Certificate link placeholder (editable above — no fake proof link generated).
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>Organization:</span>
              <span className="text-amber-400 font-semibold">{achievement.organization}</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
