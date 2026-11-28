import React, { useState, useRef, useEffect } from 'react';
import { 
  personalInfo, 
  learningJourney, 
  technicalSkills, 
  saiContributions, 
  featuredProjects, 
  educationData, 
  achievementData,
  terminalCommandsHelp 
} from '../data/portfolioData';
import { Terminal as TerminalIcon, CornerDownLeft, Maximize2, Minimize2, Trash2, HelpCircle } from 'lucide-react';

export default function InteractiveTerminal() {
  const [history, setHistory] = useState([
    { type: 'system', text: 'Welcome to Parth Mohindroo\'s Developer Terminal (v1.0.0-NST).' },
    { type: 'system', text: 'Type "help" to view all available commands, or click the quick pills below.' },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr) => {
    const rawCmd = cmdStr.trim();
    if (!rawCmd) return;

    const cmd = rawCmd.toLowerCase();
    
    // Append to command history
    setCommandHistory(prev => [...prev, rawCmd]);
    setHistoryIndex(-1);

    // Add command echo to history
    const newHistory = [...history, { type: 'input', text: `parth@nst-portfolio:~$ ${rawCmd}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-1.5 font-mono text-xs text-slate-300">
              <p className="text-purple-400 font-bold mb-2">Available System Commands:</p>
              {terminalCommandsHelp.map((item) => (
                <div key={item.command} className="grid grid-cols-1 sm:grid-cols-4 gap-1">
                  <span className="text-cyan-300 font-semibold">{item.command}</span>
                  <span className="sm:col-span-3 text-slate-400">{item.description}</span>
                </div>
              ))}
            </div>
          )
        });
        break;

      case 'about':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-2 font-mono text-xs text-slate-300">
              <p className="text-emerald-400 font-bold">PARTH MOHINDROO — Aspiring AI/ML Engineer</p>
              <p className="text-slate-400">Newton School of Technology • B.Tech CSE (AI & ML) • Class of 2030</p>
              <p className="italic text-slate-200 border-l-2 border-purple-500 pl-2 mt-1">"{personalInfo.aboutMe}"</p>
            </div>
          )
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-3 font-mono text-xs text-slate-300">
              <p className="text-blue-400 font-bold">VERIFIED TECHNICAL SKILLS:</p>
              {technicalSkills.map((cat) => (
                <div key={cat.category} className="space-y-1">
                  <span className="text-purple-300 font-semibold uppercase">{cat.category}:</span>
                  <div className="flex flex-wrap gap-1.5 mt-0.5">
                    {cat.skills.map((s) => (
                      <span key={s.name} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                        {s.name} ({s.level})
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )
        });
        break;

      case 'contributions':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-2 font-mono text-xs text-slate-300">
              <p className="text-purple-400 font-bold">S&AI OPEN SOURCE CONTRIBUTIONS (10 Tasks Documented):</p>
              <p className="text-slate-400 text-[11px]">Repository: {personalInfo.saiRepoUrl}</p>
              <div className="space-y-1.5 mt-2 max-h-60 overflow-y-auto pr-1">
                {saiContributions.map((t) => (
                  <div key={t.id} className="p-1.5 rounded bg-slate-900 border border-slate-800">
                    <div className="flex items-center justify-between text-slate-200 font-semibold">
                      <span>[{t.officialTaskId}] {t.name}</span>
                      <span className="text-blue-400 text-[11px]">{t.category}</span>
                    </div>
                    <p className="text-slate-400 text-[11px] mt-0.5">{t.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-3 font-mono text-xs text-slate-300">
              <p className="text-cyan-400 font-bold">FEATURED TECHNICAL PROJECTS:</p>
              {featuredProjects.map((p) => (
                <div key={p.id} className="p-2 rounded bg-slate-900 border border-slate-800 space-y-1">
                  <div className="text-slate-100 font-bold">{p.title} <span className="text-purple-400 font-normal">({p.type})</span></div>
                  <p className="text-slate-400">{p.solutionOverview}</p>
                  <p className="text-[11px] text-cyan-300">Stack: {p.techStack.join(', ')}</p>
                </div>
              ))}
            </div>
          )
        });
        break;

      case 'education':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-2 font-mono text-xs text-slate-300">
              <p className="text-amber-400 font-bold">ACADEMIC & COMPETITIVE CREDENTIALS:</p>
              <div className="p-2 rounded bg-slate-900 border border-slate-800">
                <p className="text-slate-100 font-semibold">{educationData.institution}</p>
                <p className="text-slate-300">{educationData.degree} — {educationData.specialization}</p>
                <p className="text-slate-400 text-[11px]">Current: {educationData.currentYear} | Expected: {educationData.expectedGraduation}</p>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-amber-900/50">
                <p className="text-amber-300 font-semibold">🏆 {achievementData.title} ({achievementData.organization})</p>
                <p className="text-slate-400 text-[11px]">Date: {achievementData.achievementDate} • {achievementData.description}</p>
              </div>
            </div>
          )
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: (
            <div className="space-y-2 font-mono text-xs text-slate-300">
              <p className="text-blue-400 font-bold">CONTACT INFORMATION & STATUS:</p>
              <p>GitHub: <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="text-cyan-300 underline">{personalInfo.githubUrl}</a></p>
              <p>Email: <a href={`mailto:${personalInfo.email}`} className="text-emerald-400 underline">{personalInfo.email}</a> (Verified)</p>
              <p>LinkedIn: <span className="text-slate-500">Not provided (No fake profile)</span></p>
            </div>
          )
        });
        break;

      case 'github':
        window.open(personalInfo.githubUrl, '_blank');
        newHistory.push({
          type: 'output',
          text: <p className="font-mono text-xs text-emerald-400">Opening {personalInfo.githubUrl} in a new tab...</p>
        });
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        newHistory.push({
          type: 'error',
          text: (
            <p className="font-mono text-xs text-red-400">
              zsh: command not found: {rawCmd}. Type <span className="text-cyan-300 font-bold underline cursor-pointer" onClick={() => handleCommand('help')}>help</span> to view available commands.
            </p>
          )
        });
        break;
    }

    setHistory(newHistory);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < commandHistory.length) {
          setHistoryIndex(nextIdx);
          setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory[commandHistory.length - 1 - nextIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <section id="terminal" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/70">
      <div className="max-w-5xl mx-auto">
        
        {/* Terminal Header Info */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs font-mono mb-3">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>Interactive Developer Environment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Interactive CLI Terminal
            </h2>
            <p className="text-slate-400 mt-2 text-base max-w-2xl">
              Execute live portfolio commands, inspect test suites, or query academic milestones directly from the shell.
            </p>
          </div>

          {/* Quick command buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            {['help', 'about', 'skills', 'contributions', 'projects', 'education', 'contact', 'clear'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-900 hover:bg-purple-950 text-slate-300 hover:text-purple-300 border border-slate-800 hover:border-purple-800 transition-colors"
              >
                ${cmd}
              </button>
            ))}
          </div>
        </div>

        {/* Terminal Window Box */}
        <div className="rounded-2xl border border-slate-800 bg-[#0B0F19] shadow-2xl overflow-hidden font-mono text-sm">
          
          {/* Window Title Bar */}
          <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs text-slate-400 font-semibold">
                parth@nst-portfolio: ~ (zsh)
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="hidden sm:inline">UTF-8</span>
              <button 
                onClick={() => setHistory([])}
                className="p-1 hover:text-slate-300"
                title="Clear screen"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Terminal Screen / Output Body */}
          <div 
            onClick={() => inputRef.current?.focus()}
            className="p-5 min-h-[320px] max-h-[460px] overflow-y-auto space-y-3 cursor-text bg-slate-950/90"
          >
            {history.map((line, idx) => (
              <div key={idx} className="leading-relaxed">
                {line.type === 'system' && (
                  <p className="text-slate-400 text-xs">{line.text}</p>
                )}
                {line.type === 'input' && (
                  <p className="text-cyan-400 text-xs font-semibold">{line.text}</p>
                )}
                {line.type === 'output' && (
                  <div className="mt-1">{line.text}</div>
                )}
                {line.type === 'error' && (
                  <div className="mt-1">{line.text}</div>
                )}
              </div>
            ))}

            {/* Current Input Prompt */}
            <div className="flex items-center gap-2 pt-2">
              <span className="text-emerald-400 font-bold text-xs whitespace-nowrap">
                parth@nst-portfolio:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-slate-100 text-xs font-mono outline-none border-none p-0 focus:ring-0"
                autoComplete="off"
                spellCheck="false"
                placeholder="type a command (e.g. help, contributions)..."
              />
              <button
                onClick={() => handleCommand(inputVal)}
                className="sm:hidden p-1 text-slate-400 hover:text-white"
                aria-label="Submit command"
              >
                <CornerDownLeft className="w-4 h-4" />
              </button>
            </div>

            <div ref={terminalEndRef} />
          </div>

          {/* Terminal Footer Navigation Bar */}
          <div className="px-4 py-2 bg-slate-900/60 border-t border-slate-800 text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2">
            <span>Tip: Use ↑ / ↓ arrow keys to cycle through previously executed commands</span>
            <span className="text-purple-400">Press ENTER to run</span>
          </div>
        </div>

      </div>
    </section>
  );
}
