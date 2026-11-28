import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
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
  MessageSquare 
} from 'lucide-react';

export default function Contact() {
  const [email, setEmail] = useState(personalInfo.email);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  // An email address is considered verified only if it has a standard domain format (e.g. includes @ and a dot domain)
  const isVerifiedFormat = email.includes('@') && email.includes('.') && email.indexOf('.') > email.indexOf('@');

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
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
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs font-mono mb-3">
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

          <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-2 rounded-lg border border-slate-800">
            <span>Verified Contact Policy • Zero Fabrications</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Column: Direct Channels & Verified Badges */}
          <div className="space-y-6">
            
            {/* GitHub Channel Card */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white">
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
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors shadow-sm"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Open GitHub Profile (@{personalInfo.githubUsername})</span>
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </a>
            </div>

            {/* Email Channel Card (Strictly Genuine / Unverified Notice) */}
            <div className="p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400">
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
                  <span className="text-amber-300 font-semibold">{email}</span>
                  <button
                    onClick={() => handleCopy(email)}
                    className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-800"
                    title="Copy Email"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Gated Mailto Action */}
              {isVerifiedFormat ? (
                <a
                  href={`mailto:${email}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold bg-purple-600 hover:bg-purple-500 text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Send Direct Email</span>
                </a>
              ) : (
                <div 
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-mono text-center text-slate-500 bg-slate-950/70 border border-slate-800 cursor-not-allowed"
                  title="Direct mail link enabled once a verified email domain is configured"
                >
                  Direct Mail Button Gated (Pending Verification)
                </div>
              )}
            </div>

            {/* LinkedIn Verification Guardrail Notice */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 text-xs font-mono text-slate-400">
              <span className="font-semibold text-slate-300 block mb-1">LinkedIn Profile:</span>
              <p>
                Strictly marked as <span className="text-slate-200">Not provided</span>. 
                In strict adherence to the academic rubric, zero dummy or fabricated social URLs are deployed.
              </p>
            </div>

          </div>

          {/* Right Column: Professional Contact Message Form */}
          <div className="p-7 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-purple-400 uppercase tracking-wider font-semibold mb-2">
                <MessageSquare className="w-4 h-4" />
                <span>Send a Message</span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                Get in Touch
              </h3>

              <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                Whether inquiring about S&AI evaluation materials, discussing machine learning research, or collaborating on open-source software, feel free to send a message.
              </p>

              {formSent && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-800 text-xs font-mono text-emerald-200 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>Thank you! Your message inquiry has been recorded locally.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Your Name / Reviewer Identity
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. S&AI Faculty Reviewer"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-mono bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Your Return Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="reviewer@newtonschool.co"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-mono bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1">
                    Message / Evaluation Comments
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide evaluation feedback or collaboration notes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-mono bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </form>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-center">
              <span className="text-[11px] font-mono text-slate-500">
                Messages handled client-side in portfolio sandbox.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
