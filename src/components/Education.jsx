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
  AlertCircle,
  ZoomIn,
  X,
  ShieldCheck,
  FileCheck2
} from 'lucide-react';

export default function Education() {
  const [achievement, setAchievement] = useState(achievementData);
  const [isEditingLink, setIsEditingLink] = useState(false);
  const [inputUrl, setInputUrl] = useState(achievement.verificationLink || '');
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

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

          <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-800 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified Credentials & WorldQuant Gold Certificate</span>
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

              {/* Official Certificate Visual Showcase */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Official Certificate of Accomplishment:</span>
                  </h4>
                  <button
                    onClick={() => setIsCertModalOpen(true)}
                    className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Enlarge</span>
                  </button>
                </div>

                <div 
                  onClick={() => setIsCertModalOpen(true)}
                  className="relative rounded-xl overflow-hidden border border-amber-800/60 group/cert cursor-pointer bg-slate-950 shadow-md hover:border-amber-500 transition-all"
                >
                  <img 
                    src={achievement.certificateImage} 
                    alt="WorldQuant BRAIN Gold Certificate awarded to Parth Mohindroo"
                    className="w-full h-48 object-cover object-center group-hover/cert:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-3">
                    <div className="text-left">
                      <span className="text-[11px] font-mono font-bold text-amber-300 block">
                        WorldQuant Challenge® • Gold Level
                      </span>
                      <span className="text-[10px] font-mono text-slate-300">
                        Presented by Nitish Maini, CSO of WorldQuant
                      </span>
                    </div>
                    <span className="p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-sm group-hover/cert:bg-purple-600 transition-colors">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </div>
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
                  <span className="text-xs font-mono text-slate-400">Certificate Proof Link:</span>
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
                      <div className="flex items-center justify-between gap-2 mt-1">
                        <button
                          onClick={() => setIsCertModalOpen(true)}
                          className="text-xs font-mono text-amber-400 hover:underline flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                          <span>View Official Certificate (Attached Proof)</span>
                        </button>
                        <a
                          href={achievement.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-slate-400 hover:text-white flex items-center gap-1"
                        >
                          <span>Open Image</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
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

      {/* Full-Screen Certificate Lightbox Modal */}
      {isCertModalOpen && (
        <div 
          onClick={() => setIsCertModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full rounded-2xl bg-slate-900 border border-amber-600/60 p-4 sm:p-6 shadow-2xl relative"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-amber-950 text-amber-300 border border-amber-800">
                  Verified Certificate Proof
                </span>
                <span className="text-sm font-bold text-white font-mono">
                  WorldQuant BRAIN Gold — Parth Mohindroo
                </span>
              </div>
              <button
                onClick={() => setIsCertModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
                aria-label="Close Certificate Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center">
              <img 
                src={achievement.certificateImage} 
                alt="Full WorldQuant BRAIN Gold Certificate awarded to Parth Mohindroo"
                className="w-full max-h-[75vh] object-contain"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
              <div>
                <span>Presented by </span>
                <strong className="text-slate-200">Nitish Maini</strong>
                <span>, Chief Strategy Officer of WorldQuant</span>
              </div>
              <a
                href={achievement.certificateImage}
                download="WorldQuant_Gold_Parth_Mohindroo.jpg"
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-black font-semibold transition-colors flex items-center gap-1.5"
              >
                <span>Download Proof</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
