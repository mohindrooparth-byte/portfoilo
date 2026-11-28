import React, { useState } from 'react';
import { educationData, achievementData, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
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
  FileCheck2,
  Download
} from 'lucide-react';

export default function Education() {
  const [achievement, setAchievement] = useState({
    ...achievementData,
    certificateImage: "/worldquant_gold_certificate.jpg",
    verificationLink: "/worldquant_gold_certificate.jpg"
  });
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const { themeConfig, playClick, playHover } = useTheme();

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono mb-3 border"
              style={{
                backgroundColor: 'rgba(245, 158, 11, 0.15)',
                borderColor: 'rgba(245, 158, 11, 0.4)',
                color: '#F59E0B'
              }}
            >
              <span>Section 5 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-amber-400" />
              <span className="font-bold text-white">Weight: 1 Mark</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education & Verified Achievements
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Academic credentials at Newton School of Technology and verified competitive quantitative milestones.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 glass-panel px-3 py-2 rounded-lg flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified Credentials & WorldQuant Gold Certificate</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* 1. Academic Degree Card */}
          <div className="rounded-2xl glass-panel p-7 shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center border"
                  style={{
                    backgroundColor: `${themeConfig.accent}20`,
                    borderColor: `${themeConfig.accent}50`,
                    color: themeConfig.accent
                  }}
                >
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
                      className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-center gap-2"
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

          {/* 2. Achievement Card — WorldQuant BRAIN Gold */}
          <div className="rounded-2xl glass-panel p-7 shadow-lg flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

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

              {/* Official Certificate Visual Preview */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-semibold flex items-center gap-1.5">
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>Official Gold Level Certificate:</span>
                  </h4>
                  <button
                    onClick={() => {
                      playClick();
                      setIsCertModalOpen(true);
                    }}
                    onMouseEnter={playHover}
                    className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Click to Enlarge</span>
                  </button>
                </div>

                <div 
                  onClick={() => {
                    playClick();
                    setIsCertModalOpen(true);
                  }}
                  onMouseEnter={playHover}
                  className="relative rounded-xl overflow-hidden border border-amber-800/60 group/cert cursor-pointer bg-slate-950 shadow-md hover:border-amber-400 transition-all hover:scale-[1.01]"
                >
                  <img 
                    src={achievement.certificateImage} 
                    alt="WorldQuant BRAIN Gold Certificate awarded to Parth Mohindroo"
                    className="w-full h-48 object-cover object-center group-hover/cert:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end justify-between p-3.5">
                    <div className="text-left">
                      <span className="text-xs font-mono font-bold text-amber-300 block">
                        WorldQuant Challenge® • GOLD LEVEL
                      </span>
                      <span className="text-[10px] font-mono text-slate-300">
                        Presented by Nitish Maini, CSO of WorldQuant
                      </span>
                    </div>
                    <span className="p-1.5 rounded-lg bg-black/60 text-white backdrop-blur-sm group-hover/cert:bg-amber-600 transition-colors">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/70 p-3 rounded-xl border border-slate-800">
                {achievement.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
              <span className="text-emerald-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Status: Authenticated</span>
              </span>
              <button
                onClick={() => {
                  playClick();
                  setIsCertModalOpen(true);
                }}
                className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                <span>View Full Credential</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Certificate Modal */}
        {isCertModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div 
              className="w-full max-w-4xl rounded-3xl glass-card-elevated border border-amber-500/50 p-6 shadow-2xl relative max-h-[95vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    WorldQuant Challenge® — Gold Level Certificate of Accomplishment
                  </h3>
                </div>
                <button
                  onClick={() => setIsCertModalOpen(false)}
                  className="p-2 text-slate-400 hover:text-white rounded-xl bg-slate-900 border border-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-amber-700/50 shadow-2xl bg-black">
                <img 
                  src={achievement.certificateImage} 
                  alt="WorldQuant BRAIN Gold Certificate awarded to Parth Mohindroo"
                  className="w-full h-auto object-contain max-h-[70vh] mx-auto"
                />
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="text-slate-400">
                  Awarded to: <strong className="text-white">Parth Mohindroo</strong> • Authorized by Nitish Maini (CSO)
                </div>
                <a
                  href={achievement.certificateImage}
                  download="Parth_Mohindroo_WorldQuant_Gold_Certificate.jpg"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Certificate Image</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
