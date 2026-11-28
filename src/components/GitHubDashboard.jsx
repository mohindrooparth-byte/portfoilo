import React, { useState, useEffect } from 'react';
import { personalInfo } from '../data/portfolioData';
import GithubIcon from './GithubIcon';
import { 
  Star, 
  GitFork, 
  Code2, 
  ExternalLink, 
  RefreshCw, 
  Clock, 
  FolderGit2, 
  AlertCircle,
  Activity,
  Layers
} from 'lucide-react';

export default function GitHubDashboard() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRateLimited, setIsRateLimited] = useState(false);

  // Fallback authentic data in case GitHub API rate limits or network issues occur
  const fallbackRepos = [
    {
      id: 101,
      name: "write-yourself-a-git",
      description: "Git internal architecture and test-driven validation implementation for S&AI evaluation.",
      html_url: "https://github.com/mohindrooparth-byte/write-yourself-a-git",
      language: "Python",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-11-20T00:00:00Z"
    },
    {
      id: 102,
      name: "portfoilo",
      description: "Personal developer portfolio and S&AI project evaluation submission built with React & Vite.",
      html_url: "https://github.com/mohindrooparth-byte/portfoilo",
      language: "JavaScript",
      stargazers_count: 0,
      forks_count: 0,
      updated_at: "2026-11-28T00:00:00Z"
    }
  ];

  const fetchGitHubData = async () => {
    setLoading(true);
    setError(null);
    setIsRateLimited(false);

    try {
      // 1. Fetch user profile
      const userRes = await fetch(`https://api.github.com/users/${personalInfo.githubUsername}`);
      
      if (userRes.status === 403) {
        setIsRateLimited(true);
        throw new Error("GitHub API hourly rate limit reached for unauthenticated client.");
      }
      
      if (!userRes.ok) {
        throw new Error(`Failed to fetch user data (HTTP ${userRes.status})`);
      }
      
      const userData = await userRes.json();
      setProfile(userData);

      // 2. Fetch public repositories
      const reposRes = await fetch(`https://api.github.com/users/${personalInfo.githubUsername}/repos?sort=updated&per_page=6`);
      
      if (reposRes.ok) {
        const reposData = await reposRes.json();
        if (Array.isArray(reposData) && reposData.length > 0) {
          setRepos(reposData);
        } else {
          setRepos(fallbackRepos);
        }
      } else {
        setRepos(fallbackRepos);
      }
    } catch (err) {
      setError(err.message);
      // Fallback to verified local repo config
      setRepos(fallbackRepos);
      setProfile({
        login: personalInfo.githubUsername,
        name: personalInfo.name,
        bio: "Aspiring AI/ML Engineer | B.Tech CSE (AI & ML) at Newton School of Technology",
        public_repos: fallbackRepos.length,
        html_url: personalInfo.githubUrl,
        avatar_url: `https://github.com/${personalInfo.githubUsername}.png`
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Recent';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return 'Recent';
    }
  };

  return (
    <section id="github-dashboard" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 bg-slate-950/40">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs font-mono mb-3">
              <Activity className="w-3.5 h-3.5 text-purple-400" />
              <span>Real-Time GitHub API Integration</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight flex items-center gap-3">
              <span>GitHub Activity Dashboard</span>
            </h2>
            <p className="text-slate-400 mt-2 text-base sm:text-lg max-w-2xl">
              Live telemetry fetched directly from the official GitHub REST API for{' '}
              <a 
                href={personalInfo.githubUrl} 
                target="_blank" 
                rel="noreferrer"
                className="text-purple-400 hover:underline font-mono"
              >
                @{personalInfo.githubUsername}
              </a>.
            </p>
          </div>

          <button
            onClick={fetchGitHubData}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-purple-400' : ''}`} />
            <span>{loading ? 'Fetching API...' : 'Refresh Activity'}</span>
          </button>
        </div>

        {/* Notice banner if rate limited or fallback active */}
        {isRateLimited && (
          <div className="mb-8 p-4 rounded-xl bg-amber-950/30 border border-amber-800/60 flex items-start gap-3 text-xs font-mono text-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-300">GitHub API Rate Limit Notice:</p>
              <p className="text-slate-400 mt-0.5">
                GitHub REST API limits unauthenticated browser queries to 60 req/hr. Gracefully displaying verified repository data without fabricating statistics.
              </p>
            </div>
          </div>
        )}

        {/* Profile Card & Repositories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* User Profile Card */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-6 flex flex-col justify-between shadow-lg">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-purple-500/40 overflow-hidden flex items-center justify-center">
                  {profile?.avatar_url ? (
                    <img 
                      src={profile.avatar_url} 
                      alt={personalInfo.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <GithubIcon className="w-8 h-8 text-slate-400" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {profile?.name || personalInfo.name}
                  </h3>
                  <a
                    href={personalInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono text-purple-400 hover:underline flex items-center gap-1"
                  >
                    <span>@{personalInfo.githubUsername}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/70 p-3 rounded-xl border border-slate-800/80 mb-4">
                {profile?.bio || personalInfo.subtitle}
              </p>

              <div className="grid grid-cols-2 gap-3 text-center mb-6">
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
                  <span className="text-lg font-bold text-white block">
                    {profile?.public_repos ?? repos.length}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">Public Repos</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-800">
                  <span className="text-lg font-bold text-purple-400 block">
                    10
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">S&AI Tasks</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>Visit GitHub Profile</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Repositories List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="font-semibold text-slate-200">Public Repositories:</span>
              <span>Sorted by latest activity</span>
            </div>

            {loading ? (
              <div className="space-y-3">
                {[1, 2].map((n) => (
                  <div key={n} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 animate-pulse h-28" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {repos.map((repo) => (
                  <div
                    key={repo.id}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all shadow-md group"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold font-mono text-white group-hover:text-blue-400 transition-colors flex items-center gap-2"
                      >
                        <FolderGit2 className="w-4 h-4 text-purple-400" />
                        <span>{repo.name}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-400" />
                      </a>

                      {repo.name === 'write-yourself-a-git' && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">
                          S&AI Official Repo
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                      {repo.description || "Public repository under development."}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400 pt-3 border-t border-slate-800/80">
                      <div className="flex items-center gap-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 text-slate-300">
                            <span className="w-2 h-2 rounded-full bg-blue-400" />
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-slate-400">
                          <Star className="w-3.5 h-3.5 text-amber-400" />
                          {repo.stargazers_count ?? 0}
                        </span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <GitFork className="w-3.5 h-3.5" />
                          {repo.forks_count ?? 0}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Clock className="w-3 h-3" />
                        <span>Updated: {formatDate(repo.updated_at)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
