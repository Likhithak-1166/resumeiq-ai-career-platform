import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, FileText, User as UserIcon, LogOut, Upload, Menu, X, CheckCircle2 } from 'lucide-react';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2.5 font-bold text-xl tracking-tight text-white group">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-500 p-2 rounded-xl text-white shadow-lg group-hover:scale-105 transition-transform">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="bg-gradient-to-r from-white via-slate-100 to-blue-200 bg-clip-text text-transparent">
              Resume<span className="text-blue-400 font-extrabold">IQ</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                <Link to="/upload" className="hover:text-white transition-colors">Upload</Link>
                <Link to="/job-match" className="hover:text-white transition-colors">Job Match</Link>
                <Link to="/skill-gap" className="hover:text-white transition-colors">Skill Gap</Link>
                <Link to="/improvement" className="hover:text-white transition-colors">AI Rewriter</Link>
                <Link to="/history" className="hover:text-white transition-colors">History</Link>
              </>
            ) : (
              <>
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
                <a href="#benefits" className="hover:text-white transition-colors">Benefits</a>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/upload"
                  className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-semibold px-3.5 py-2 rounded-lg shadow transition-all"
                >
                  <Upload className="w-4 h-4" />
                  Upload Resume
                </Link>
                <div className="h-5 w-[1px] bg-slate-700 mx-1"></div>
                <Link to="/profile" className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg border border-slate-700">
                  <UserIcon className="w-3.5 h-3.5 text-blue-400" />
                  <span>{user?.name || "Account"}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="text-slate-400 hover:text-red-400 p-2 rounded-lg hover:bg-slate-800 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="text-xs font-semibold text-slate-300 hover:text-white px-3.5 py-2">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm transition-all"
                >
                  Get Started Free
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-400 hover:text-white p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2 text-sm">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Dashboard</Link>
              <Link to="/upload" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Upload Resume</Link>
              <Link to="/job-match" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Job Match</Link>
              <Link to="/skill-gap" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Skill Gap</Link>
              <Link to="/improvement" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">AI Rewriter</Link>
              <Link to="/history" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Analysis History</Link>
              <Link to="/profile" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Profile</Link>
              <button onClick={handleLogout} className="block w-full text-left py-2 text-red-400 font-medium">Sign Out</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-200">Sign In</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-blue-400 font-semibold">Get Started Free</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
