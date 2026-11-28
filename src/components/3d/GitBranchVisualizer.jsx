import React, { useState } from 'react';
import { saiContributions } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { GitBranch, GitCommit, GitPullRequest, ArrowUpRight, Terminal, CheckCircle2 } from 'lucide-react';

export default function GitBranchVisualizer({ onSelectTask, activeTaskId }) {
  const { themeConfig, playClick, playHover } = useTheme();
  const [hoveredNode, setHoveredNode] = useState(null);

  // Layout coordinates for 10 Git nodes across 3 parallel branch lanes:
  // Lane 0: main / production
  // Lane 1: feature / testing & commands
  // Lane 2: refactor & integrity
  const nodes = [
    { id: 1, taskId: 'TASK-01', name: 'cmd_check_ignore', branch: 'main', x: 60, y: 80, sha: '9a4b2c' },
    { id: 2, taskId: 'TASK-02', name: 'log_graphviz', branch: 'feature/cli-bounds', x: 140, y: 150, sha: 'e1d87f' },
    { id: 3, taskId: 'TASK-03', name: 'ref_create', branch: 'main', x: 230, y: 80, sha: '7f3a1b' },
    { id: 4, taskId: 'TASK-04', name: 'index_read', branch: 'feature/cli-bounds', x: 310, y: 150, sha: 'b52e09' },
    { id: 5, taskId: 'TASK-05', name: 'tree_to_dict', branch: 'main', x: 400, y: 80, sha: '3c8f41' },
    { id: 6, taskId: 'TASK-06', name: 'tree_checkout', branch: 'refactor/tree', x: 480, y: 20, sha: '5a9d20' },
    { id: 7, taskId: 'TASK-07', name: 'cmd_hash_object', branch: 'feature/cli-bounds', x: 570, y: 150, sha: '11e4f6' },
    { id: 8, taskId: 'TASK-08', name: 'cmd_tag', branch: 'main', x: 660, y: 80, sha: '88b2a5' },
    { id: 9, taskId: 'TASK-09', name: 'object_find', branch: 'refactor/tree', x: 740, y: 20, sha: '47d9e1' },
    { id: 10, taskId: 'TASK-10', name: 'ref_resolve', branch: 'main', x: 840, y: 80, sha: '66fa33' }
  ];

  return (
    <div className="mb-12 p-6 rounded-2xl glass-panel relative overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div 
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${themeConfig.accent}25`, color: themeConfig.accent }}
          >
            <GitBranch className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <span>Interactive Git Branch Topology</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                10 Verified Nodes
              </span>
            </h4>
            <p className="text-xs text-slate-400 font-mono">
              Repository: <code className="text-purple-300">write-yourself-a-git</code> • Click any node to inspect task
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeConfig.secondary }} />
            <span>main</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: themeConfig.accent }} />
            <span>feature branches</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>refactor</span>
          </span>
        </div>
      </div>

      {/* SVG Canvas for interactive Git Graph */}
      <div className="w-full overflow-x-auto pb-2 scrollbar-none">
        <div className="min-w-[900px] h-[190px] relative">
          <svg className="w-full h-full" viewBox="0 0 900 180" fill="none">
            {/* Defs for gradients & glowing filters */}
            <defs>
              <linearGradient id="mainBranchGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={themeConfig.secondary} stopOpacity="0.8" />
                <stop offset="100%" stopColor={themeConfig.accent} stopOpacity="0.8" />
              </linearGradient>
              <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Main Branch Trunk Line */}
            <line 
              x1="30" y1="80" x2="870" y2="80" 
              stroke="url(#mainBranchGrad)" 
              strokeWidth="3" 
              strokeDasharray="4 2"
              className="animate-pulse"
            />

            {/* Branching Bezier Curves */}
            {/* main -> feature (task 2) */}
            <path d="M 60 80 C 90 80, 100 150, 140 150" stroke={themeConfig.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
            {/* task 2 -> task 4 */}
            <line x1="140" y1="150" x2="310" y2="150" stroke={themeConfig.accent} strokeWidth="2" opacity="0.6" />
            {/* task 4 -> merge back to task 5 */}
            <path d="M 310 150 C 350 150, 360 80, 400 80" stroke={themeConfig.accent} strokeWidth="2.5" fill="none" opacity="0.6" />

            {/* main -> refactor (task 6) */}
            <path d="M 400 80 C 430 80, 440 20, 480 20" stroke="#10B981" strokeWidth="2.5" fill="none" opacity="0.7" />
            {/* task 6 -> merge to task 8 */}
            <path d="M 480 20 C 530 20, 590 80, 660 80" stroke="#10B981" strokeWidth="2" fill="none" opacity="0.7" />

            {/* task 7 feature branch */}
            <path d="M 400 80 C 470 80, 500 150, 570 150" stroke={themeConfig.accent} strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M 570 150 C 610 150, 630 80, 660 80" stroke={themeConfig.accent} strokeWidth="2" fill="none" opacity="0.6" />

            {/* task 9 branch */}
            <path d="M 660 80 C 690 80, 710 20, 740 20" stroke="#10B981" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M 740 20 C 780 20, 810 80, 840 80" stroke="#10B981" strokeWidth="2" fill="none" opacity="0.7" />

            {/* Render 10 Git Commit Nodes */}
            {nodes.map((node) => {
              const isSelected = activeTaskId === node.id;
              const isHover = hoveredNode === node.id;
              const nodeColor = node.branch === 'main' 
                ? themeConfig.secondary 
                : node.branch.includes('refactor') 
                  ? '#10B981' 
                  : themeConfig.accent;

              return (
                <g 
                  key={node.id} 
                  className="cursor-pointer transition-transform duration-200"
                  onClick={() => {
                    playClick();
                    if (onSelectTask) onSelectTask(node.id);
                  }}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredNode(node.id);
                  }}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  {/* Outer pulse circle when selected */}
                  {isSelected && (
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r="16" 
                      fill="none" 
                      stroke={nodeColor} 
                      strokeWidth="2"
                      opacity="0.8"
                      className="animate-ping"
                    />
                  )}

                  {/* Node Outer Ring */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r={isSelected || isHover ? 11 : 9} 
                    fill="#0F172A" 
                    stroke={nodeColor} 
                    strokeWidth={isSelected ? 3 : 2}
                    filter={isSelected || isHover ? "url(#glowFilter)" : undefined}
                  />

                  {/* Inner Node Core */}
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r={isSelected || isHover ? 5 : 4} 
                    fill={nodeColor} 
                  />

                  {/* Task ID Label */}
                  <text 
                    x={node.x} 
                    y={node.y > 80 ? node.y + 20 : node.y - 14} 
                    textAnchor="middle" 
                    fill={isSelected ? "#FFFFFF" : "#94A3B8"} 
                    fontSize="11" 
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={isSelected ? "bold" : "normal"}
                  >
                    {node.taskId}
                  </text>

                  {/* Function Name on Hover or Selected */}
                  {(isSelected || isHover) && (
                    <text 
                      x={node.x} 
                      y={node.y > 80 ? node.y + 32 : node.y - 26} 
                      textAnchor="middle" 
                      fill="#38BDF8" 
                      fontSize="10" 
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="bold"
                    >
                      {node.name}()
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Interactive Node Callout Bar */}
      {activeTaskId && (
        <div className="mt-2 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-slate-300">
              Active Focus: <strong className="text-white">TASK-{activeTaskId.toString().padStart(2, '0')}</strong> ({saiContributions.find(t => t.id === activeTaskId)?.name})
            </span>
          </div>
          <span className="text-purple-300">
            Card Highlighted Below ↓
          </span>
        </div>
      )}
    </div>
  );
}
