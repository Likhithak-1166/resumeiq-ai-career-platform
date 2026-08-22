import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Calendar, ShieldCheck, Cpu, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-4xl">
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              <span>User Profile & Settings</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage your personal details and system preferences.
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Account Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Account Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
                  <div className="p-2.5 bg-blue-100 text-blue-600 rounded-lg">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Full Name</span>
                    <span className="text-xs font-bold text-slate-800">{user?.name || 'User Candidate'}</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center gap-3">
                  <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-lg">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Email Address</span>
                    <span className="text-xs font-bold text-slate-800">{user?.email || 'user@example.com'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* AI Engine Status */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">AI Engine Architecture</h3>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-start gap-3">
                <Cpu className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <span className="font-bold text-slate-800 block">Google Gemini LLM Service</span>
                  <p className="text-slate-500 leading-relaxed">
                    ResumeIQ leverages LLM intelligence and NLP analysis to parse section semantics, keyword coverage, and ATS compliance.
                  </p>
                  <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 mt-1">
                    System Status: Operational
                  </span>
                </div>
              </div>
            </div>

            {/* Logout Action */}
            <div className="pt-2">
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold px-4 py-3 rounded-xl border border-red-200 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out of Account</span>
              </button>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
