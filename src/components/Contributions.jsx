import React, { useState } from 'react';
import { saiContributions, personalInfo } from '../data/portfolioData';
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
  Search
} from 'lucide-react';

export default function Contributions() {
  const [tasks, setTasks] = useState(saiContributions);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [editFormData, setEditFormData] = useState({ officialTaskId: '', prUrl: '' });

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
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStartEdit = (task) => {
    setEditingTask(task.id);
    setEditFormData({
      officialTaskId: task.officialTaskId,
      prUrl: task.prUrl
    });
  };

  const handleSaveEdit = (taskId) => {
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

  return (
    <section id="contributions" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header with Rubric Tag */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/80 border border-purple-700/80 text-purple-300 text-xs font-mono mb-3">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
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
            <div className="px-4 py-2.5 rounded-xl bg-purple-950/40 border border-purple-800/60 text-xs font-mono text-purple-200 flex items-center justify-between gap-3 shadow-inner">
              <span className="text-slate-400">Audit Status:</span>
              <span className="font-bold text-purple-300">10 Git Development Tasks Documented</span>
            </div>

            <a
              href={personalInfo.saiRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-md shadow-purple-600/20 transition-all"
            >
              <FolderGit2 className="w-4 h-4" />
              <span>View S&AI Repository</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Anti-Fabrication & Editable Architecture Notice */}
        <div className="mb-8 p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs font-mono text-slate-300">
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
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-purple-600 text-white font-semibold shadow-md shadow-purple-600/30'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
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

            return (
              <div
                key={task.id}
                className="flex flex-col justify-between rounded-2xl bg-slate-900/90 border border-slate-800/90 hover:border-slate-700 transition-all p-6 shadow-lg hover:shadow-xl relative group"
              >
                <div>
                  {/* Card Header: Task Number, Official ID & Category */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-purple-950 text-purple-300 border border-purple-800">
                        {task.taskNumber}
                      </span>
                      
                      {/* Official Task ID badge (Editable) */}
                      {isEditing ? (
                        <input
                          type="text"
                          value={editFormData.officialTaskId}
                          onChange={(e) => setEditFormData({ ...editFormData, officialTaskId: e.target.value })}
                          className="px-2 py-0.5 text-xs font-mono bg-slate-950 border border-purple-500 rounded text-purple-300 focus:outline-none w-28"
                          placeholder="Task ID"
                        />
                      ) : (
                        <span 
                          onClick={() => handleStartEdit(task)}
                          className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 hover:border-purple-500 cursor-pointer flex items-center gap-1 group/id"
                          title="Click to edit Official Task ID"
                        >
                          <span>{task.officialTaskId}</span>
                          <Edit3 className="w-2.5 h-2.5 text-slate-500 group-hover/id:text-purple-400" />
                        </span>
                      )}

                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-blue-950/60 text-blue-300 border border-blue-800/60">
                        {task.category}
                      </span>
                    </div>

                    {/* Quick Edit Toggle */}
                    <button
                      onClick={() => isEditing ? handleSaveEdit(task.id) : handleStartEdit(task)}
                      className="text-xs font-mono text-slate-400 hover:text-purple-300 flex items-center gap-1 px-2 py-1 rounded bg-slate-800/60 border border-slate-700/60 transition-colors"
                      title={isEditing ? "Save changes" : "Edit task fields"}
                    >
                      {isEditing ? (
                        <span className="text-emerald-400 font-semibold flex items-center gap-1">
                          <Check className="w-3 h-3" /> Save
                        </span>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Edit3 className="w-3 h-3" /> Edit
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Task Name */}
                  <h3 className="text-xl font-mono font-bold text-white mb-3 group-hover:text-purple-300 transition-colors flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-purple-400 flex-shrink-0" />
                    <span>{task.name}</span>
                  </h3>

                  {/* Description */}
                  <div className="mb-4">
                    <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold mb-1">
                      Description of Modifications:
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/50 p-3 rounded-xl border border-slate-800/70">
                      {task.description}
                    </p>
                  </div>

                  {/* Technical Rationale */}
                  <div className="mb-4">
                    <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold mb-1">
                      Technical Rationale:
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed bg-purple-950/20 p-3 rounded-xl border border-purple-900/30">
                      {task.technicalRationale}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {task.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700/60"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* If Editing PR URL */}
                  {isEditing && (
                    <div className="mb-4 p-3 rounded-xl bg-slate-950 border border-purple-800/80">
                      <label className="block text-xs font-mono text-purple-300 mb-1">
                        Enter Official PR URL for {task.name}:
                      </label>
                      <input
                        type="url"
                        placeholder="https://github.com/mohindrooparth-byte/write-yourself-a-git/pull/..."
                        value={editFormData.prUrl}
                        onChange={(e) => setEditFormData({ ...editFormData, prUrl: e.target.value })}
                        className="w-full px-3 py-1.5 text-xs font-mono bg-slate-900 border border-slate-700 rounded text-slate-100 focus:outline-none focus:border-purple-400"
                      />
                      <div className="mt-2 flex justify-end gap-2">
                        <button
                          onClick={() => setEditingTask(null)}
                          className="px-2 py-1 text-xs text-slate-400 hover:text-white"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleSaveEdit(task.id)}
                          className="px-3 py-1 text-xs font-semibold bg-purple-600 text-white rounded hover:bg-purple-500"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Actions Footer */}
                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                  
                  {/* View Pull Request Button (strictly enabled only with real URL) */}
                  {hasPrUrl ? (
                    <a
                      href={task.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-mono font-semibold bg-purple-600 hover:bg-purple-500 text-white transition-all shadow-md shadow-purple-600/30"
                    >
                      <GitPullRequest className="w-3.5 h-3.5" />
                      <span>View Pull Request</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <div 
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-mono text-slate-500 bg-slate-950/70 border border-slate-800 cursor-not-allowed select-none group/pr relative"
                      title="PR URL placeholder: Enter your pull request link to enable."
                    >
                      <GitPullRequest className="w-3.5 h-3.5 text-slate-600" />
                      <span>PR Placeholder (Pending URL)</span>
                    </div>
                  )}

                  {/* View Repository Button */}
                  <a
                    href={task.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-mono font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-colors"
                  >
                    <span>View Repository</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>

                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state if search yields no results */}
        {filteredTasks.length === 0 && (
          <div className="text-center py-12 p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-slate-300 font-mono text-sm">No tasks match your filter criteria.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-3 px-3 py-1.5 text-xs font-mono text-purple-400 hover:text-purple-300 underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
