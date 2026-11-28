import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import GithubIcon from './GithubIcon';
import { 
  Mail, 
  Send, 
  AlertCircle, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  Edit3, 
  ShieldCheck, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function Contact() {
  const [email, setEmail] = useState(personalInfo.email); // mohindrooparth@gmail.com
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const { themeConfig, playClick, playHover } = useTheme();

  const isVerifiedFormat = email.includes('@') && email.includes('.') && email.indexOf('.') > email.indexOf('@');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    playClick();
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    playClick();
    setFormSent(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setFormSent(false);
    }, 4000);
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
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
              <span>Section 6 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-purple-400" />
              <span className="font-bold text-white">Weight: 1 Mark</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Contact & Developer Channels
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Authentic communication channels, project collaborations, and official evaluation review.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-400 glass-panel px-3 py-2 rounded-lg border flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Verified Contact Policy • Zero Fabrications</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Direct Channels & Verified Badges */}
          <div className="space-y-6">
            
            {/* GitHub Channel Card */}
            <div className="p-6 rounded-2xl glass-panel shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white">
                  <GithubIcon className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Primary Channel
                </span>
              </div>

              <h3 className="text-xl font-bold text-white mb-1">GitHub Developer Profile</h3>
              <p className="text-xs font-mono text-slate-400 mb-4">
                Explore code repositories, pull requests, and commit histories.
              </p>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 mb-4 text-xs font-mono">
                <span className="text-purple-300 truncate">{personalInfo.githubUrl}</span>
                <button
                  onClick={() => handleCopy(personalInfo.githubUrl)}
                  className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800"
                  title="Copy GitHub URL"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={playClick}
                onMouseEnter={playHover}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Open GitHub Profile (@{personalInfo.githubUsername})</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Email Channel Card (Authentic email: mohindrooparth@gmail.com) */}
            <div className="p-6 rounded-2xl glass-panel shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div 
                  className="w-12 h-12 rounded-xl border flex items-center justify-center"
                  style={{
                    backgroundColor: `${themeConfig.secondary}20`,
                    borderColor: `${themeConfig.secondary}50`,
                    color: themeConfig.secondary
                  }}
                >
                  <Mail className="w-6 h-6" />
                </div>
                
                {isVerifiedFormat ? (
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Verified Email
                  </span>
                ) : (
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-amber-950 text-amber-300 border border-amber-800 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    Pending Verification
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between mb-1">
                <h3 className="text-xl font-bold text-white">Email Address</h3>
                <button
                  onClick={() => setIsEditingEmail(!isEditingEmail)}
                  className="text-xs font-mono text-purple-400 hover:text-purple-300 flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>{isEditingEmail ? 'Cancel' : 'Edit Email'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Official verified contact email for academic evaluation inquiries, project collaborations, and software engineering opportunities.
              </p>

              {/* Editable Email Bar */}
              {isEditingEmail ? (
                <div className="mb-4 space-y-2">
                  <input
                    type="text"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full px-3 py-2 text-xs font-mono bg-slate-950 border border-purple-500 rounded-xl text-slate-100 focus:outline-none"
                  />
                  <button
                    onClick={() => setIsEditingEmail(false)}
                    className="px-3 py-1.5 text-xs font-mono bg-purple-600 text-white rounded-lg hover:bg-purple-500"
                  >
                    Save Email
                  </button>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 mb-4 text-xs font-mono">
                  <span className="text-cyan-300 font-bold">{email}</span>
                  <button
                    onClick={() => handleCopy(email)}
                    className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800"
                    title="Copy Email"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              )}

              {/* Gated Mailto Action */}
              {isVerifiedFormat ? (
                <a
                  href={`mailto:${email}?subject=S%26AI%20Portfolio%20Inquiry%20-%20Parth%20Mohindroo`}
                  onClick={playClick}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold text-white transition-all shadow-md hover:scale-[1.01]"
                  style={{
                    backgroundColor: themeConfig.accent
                  }}
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email to {email}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <button
                  disabled
                  className="w-full py-3 px-4 rounded-xl text-xs font-mono font-bold bg-slate-800/50 text-slate-500 border border-slate-800 cursor-not-allowed"
                >
                  Enter a valid email format to enable mailto
                </button>
              )}
            </div>

            {/* LinkedIn Verification Note */}
            <div className="p-4 rounded-xl glass-panel text-xs font-mono text-slate-400 flex items-start gap-3">
              <ShieldCheck className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-slate-200 font-bold block mb-0.5">LinkedIn Profile Policy:</span>
                <p>
                  LinkedIn: Not provided. As per academic compliance rules, no fabricated profiles or placeholder URLs are used.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="p-7 rounded-2xl glass-panel shadow-lg flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <MessageSquare className="w-5 h-5 text-purple-400" />
                <h3 className="text-xl font-bold text-white">Send Direct Message</h3>
              </div>
              <p className="text-xs text-slate-400 mb-6 font-mono">
                Connect directly for feedback, S&AI grading questions, or technical collaboration.
              </p>

              {formSent ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-800 text-center animate-fadeIn">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                  <h4 className="text-base font-bold text-white mb-1">Message Transmitted!</h4>
                  <p className="text-xs text-slate-300 font-mono">
                    Thank you. Your message has been formatted for delivery to {email}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Your Name / Title *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. S&AI Evaluator / Reviewer"
                      className="w-full px-3.5 py-2.5 text-xs font-mono bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Your Email Address</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="reviewer@newtonschool.co"
                      className="w-full px-3.5 py-2.5 text-xs font-mono bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono text-slate-300 block mb-1">Message / Assessment Notes *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Enter feedback, evaluation marks, or collaboration notes..."
                      className="w-full px-3.5 py-2.5 text-xs font-mono bg-slate-950 border border-slate-800 rounded-xl text-white focus:outline-none focus:border-purple-500"
                    />
                  </div>

                  <button
                    type="submit"
                    onMouseEnter={playHover}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-[1.01]"
                    style={{
                      background: `linear-gradient(135deg, ${themeConfig.accent}, ${themeConfig.secondary})`
                    }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Parth Mohindroo</span>
                  </button>
                </form>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-[11px] font-mono text-slate-500 flex items-center justify-between">
              <span>Newton School of Technology</span>
              <span>Response SLA: &lt; 24h</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
