import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  UploadCloud,
  FileCheck2,
  ShieldCheck,
  Target,
  Sparkles,
  BookOpen,
  FolderGit2,
  History,
  User,
  Lightbulb
} from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Upload Resume', path: '/upload', icon: UploadCloud },
    { name: 'ATS Checker', path: '/ats-checker', icon: ShieldCheck },
    { name: 'Job Match', path: '/job-match', icon: Target },
    { name: 'Skill Gap Matrix', path: '/skill-gap', icon: FileCheck2 },
    { name: 'AI Section Rewriter', path: '/improvement', icon: Sparkles },
    { name: 'Learning Roadmap', path: '/learning', icon: BookOpen },
    { name: 'Project Ideas', path: '/projects', icon: FolderGit2 },
    { name: 'Analysis History', path: '/history', icon: History },
    { name: 'Profile & Settings', path: '/profile', icon: User },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-4rem)] border-r border-slate-800 p-4 hidden md:block shrink-0">
      <div className="space-y-1">
        <p className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Career Assistant
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-800 px-3">
        <div className="bg-slate-800/70 rounded-xl p-3.5 border border-slate-700/60">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-1">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>AI Career Pro Tip</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Re-analyzing your resume after updating missing skills boosts your match score by an average of 18%.
          </p>
        </div>
      </div>
    </aside>
  );
}
