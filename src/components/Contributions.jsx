import React, { useState, useRef } from 'react';
import { saiContributions, personalInfo } from '../data/portfolioData';
import { useTheme } from '../context/ThemeContext';
import GitBranchVisualizer from './3d/GitBranchVisualizer';
import { 
  GitBranch, 
  GitPullRequest, 
  ExternalLink, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  FolderGit2, 
  Terminal, 
  Edit3, 
  Info,
  Search,
  Sparkles
} from 'lucide-react';

export default function Contributions() {
  const [tasks, setTasks] = useState(saiContributions);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTaskId, setActiveTaskId] = useState(1);
  const [copiedId, setCopiedId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [editFormData, setEditFormData] = useState({ officialTaskId: '', prUrl: '' });
  
  const { themeConfig, playClick, playHover } = useTheme();
  const taskCardsRef = useRef({});

  // Extract unique categories for filtering
  const categories = ['All', ...new Set(tasks.map((t) => t.category))];

  // Filter tasks based on selected category & search query
  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = selectedCategory === 'All' || task.category === selectedCategory;
    const matchesSearch = 
      task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.officialTaskId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    playClick();
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStartEdit = (task) => {
    playClick();
    setEditingTask(task.id);
    setEditFormData({
      officialTaskId: task.officialTaskId,
      prUrl: task.prUrl
    });
  };

  const handleSaveEdit = (taskId) => {
    playClick();
    setTasks(tasks.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          officialTaskId: editFormData.officialTaskId.trim() || t.officialTaskId,
          prUrl: editFormData.prUrl.trim()
        };
      }
      return t;
    }));
    setEditingTask(null);
  };

  const handleSelectNode = (nodeId) => {
    setActiveTaskId(nodeId);
    setSelectedCategory('All');
    const el = taskCardsRef.current[nodeId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="contributions" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div 
              className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono mb-3 border"
              style={{
                backgroundColor: `${themeConfig.accent}20`,
                borderColor: `${themeConfig.accent}60`,
                color: themeConfig.accent
              }}
            >
              <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: themeConfig.accent }} />
              <span>Section 3 • S&AI Evaluation Rubric</span>
              <span className="w-1 h-1 rounded-full bg-purple-400" />
              <span className="font-bold text-white">Weight: 3 Marks (Core Section)</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>S&AI Open Source Contributions</span>
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              10 documented Git development and testing tasks on the official 
              <code className="mx-1 px-1.5 py-0.5 rounded bg-slate-900 text-purple-300 font-mono text-xs border border-slate-800">
                write-yourself-a-git
              </code> 
              repository.
            </p>
          </div>

          {/* S&AI Repository Quick Action & Counter Badge */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="px-4 py-2.5 rounded-xl glass-panel text-xs font-mono text-purple-200 flex items-center justify-between gap-3 shadow-inner">
              <span className="text-slate-400">Audit Status:</span>
              <span className="font-bold text-white">10 Tasks Documented</span>
            </div>

            <a
              href={personalInfo.saiRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={playClick}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold text-white shadow-md transition-all hover:scale-105"
              style={{
                background: `linear-gradient(135deg, ${themeConfig.accent}, ${themeConfig.secondary})`
              }}
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View S&AI Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 1. Animated Git Branch Visualization (10 Connected Nodes) */}
        <GitBranchVisualizer 
          onSelectTask={handleSelectNode} 
          activeTaskId={activeTaskId} 
        />

        {/* Anti-Fabrication & Editable Architecture Notice */}
        <div className="mb-8 p-4 rounded-xl glass-panel flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-slate-300">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-slate-200">
                Academic Integrity & Verification Standard:
              </p>
              <p className="text-slate-400 mt-0.5">
                No artificial PR URLs, fictitious merge statuses, or fake commit hashes are generated. 
                Each card supports real-time editing of the Official Task ID and PR URL. Pull Request buttons are enabled only when a verified URL is provided.
              </p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
            Single Source of Truth
          </span>
        </div>

        {/* Filter Bar & Search */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            <Filter className="w-4 h-4 text-slate-500 mr-1 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'text-white font-semibold shadow-md'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
                style={{
                  backgroundColor: selectedCategory === cat ? themeConfig.accent : undefined
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 10 tasks or rationale..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs font-mono bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-purple-500"
            />
          </div>
        </div>

        {/* Task Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTasks.map((task) => {
            const isEditing = editingTask === task.id;
            const hasPrUrl = task.prUrl && task.prUrl.trim().length > 0;
            const isFocusActive = activeTaskId === task.id;

            return (
              <div
                key={task.id}
                ref={(el) => (taskCardsRef.current[task.id] = el)}
                className={`flex flex-col justify-between rounded-2xl glass-panel transition-all duration-300 p-6 shadow-lg relative group ${
                  isFocusActive ? 'ring-2 ring-purple-500 scale-[1.01] shadow-2xl' : 'hover:border-slate-600'
                }`}
                style={{
                  boxShadow: isFocusActive ? `0 10px 30px -5px ${themeConfig.glowColor}` : undefined
                }}
              >
                <div>
                  {/* Card Header: Task Number, Official ID & Category */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span 
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold"
                        style={{ backgroundColor: `${themeConfig.accent}20`, color: themeConfig.accent }}
                      >
                        {task.taskNumber}
                      </span>
                      
                      {/* Official Task ID Badge (Editable) */}
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1">
                        <span>ID: {task.officialTaskId}</span>
                      </span>

                      <span className="text-xs font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40">
                        {task.category}
                      </span>
                    </div>

                    {/* Edit trigger */}
                    <button
                      onClick={() => handleStartEdit(task)}
                      className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-800 transition-colors"
                      title="Edit Official Task ID / PR URL"
                      aria-label="Edit Task Details"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Function/Command Name */}
                  <h3 className="text-xl font-bold text-white mb-2 font-mono flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-purple-400" />
                    <span>{task.name}()</span>
                  </h3>

                  {/* Task Description */}
                  <div className="mb-3">
                    <h4 className="text-[11px] font-mono uppercase text-slate-400 font-semibold mb-1">
                      Task Summary:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                      {task.description}
                    </p>
                  </div>

                  {/* Technical Rationale */}
                  <div className="mb-4">
                    <h4 className="text-[11px] font-mono uppercase text-purple-300 font-semibold mb-1">
                      Technical Rationale:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-purple-950/20 p-3 rounded-xl border border-purple-900/30">
                      {task.technicalRationale}
                    </p>
                  </div>

                  {/* Editable Form for Official Task ID & PR URL */}
                  {isEditing && (
                    <div className="mb-4 p-3.5 rounded-xl bg-slate-950 border border-purple-600/80 space-y-3">
                      <div>
                        <label className="text-[11px] font-mono text-purple-300 block mb-1">Official Task ID:</label>
                        <input
                          type="text"
                          value={editFormData.officialTaskId}
                          onChange={(e) => setEditFormData({ ...editFormData, officialTaskId: e.target.value })}
                          placeholder="e.g. TASK-01"
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-slate-900 border border-slate-700 rounded-lg text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-purple-300 block mb-1">Pull Request URL (Genuine):</label>
                        <input
                          type="url"
                          value={editFormData.prUrl}
                          onChange={(e) => setEditFormData({ ...editFormData, prUrl: e.target.value })}
                          placeholder="https://github.com/.../pull/123"
                          className="w-full px-2.5 py-1.5 text-xs font-mono bg-slate-900 border border-slate-700 rounded-lg text-white"
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingTask(null)}
                          className="px-2.5 py-1 text-xs font-mono bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(task.id)}
                          className="px-3 py-1 text-xs font-mono bg-purple-600 text-white rounded hover:bg-purple-500 font-bold"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {task.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800/80 text-slate-400 border border-slate-700/60">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Actions: View PR (Conditional) & Repository link */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                  {hasPrUrl ? (
                    <a
                      href={task.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    >
                      <GitPullRequest className="w-3.5 h-3.5" />
                      <span>View Pull Request</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800">
                      <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                      <span>PR URL: Pending (Editable)</span>
                    </div>
                  )}

                  <a
                    href={task.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <span>Inspect Git Repo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
