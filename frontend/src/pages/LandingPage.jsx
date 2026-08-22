import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Target,
  FileSearch,
  BookOpen,
  FolderGit2,
  TrendingUp,
  Award
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 selection:bg-blue-600 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-6 animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Next-Gen AI Resume & Career Intelligence Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            Turn Your Resume Into Your <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Career Advantage</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            AI-powered resume analysis, ATS optimization, skill-gap detection, and personalized learning & project recommendations tailored to your dream job.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/25 transition-all text-sm group"
            >
              <span>Analyze My Resume</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-8 py-4 rounded-xl border border-slate-700 transition-all text-sm"
            >
              See How It Works
            </a>
          </div>

          {/* Live Interactive UI Mockup */}
          <div className="mt-16 max-w-5xl mx-auto rounded-2xl p-3 bg-gradient-to-b from-slate-800 to-slate-900 border border-slate-700/70 shadow-2xl">
            <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 text-left p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-xs text-slate-500 font-mono ml-2">resumeiq_dashboard_v2.0.app</span>
                </div>
                <span className="text-xs font-semibold px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
                  Target Role: Java Backend Developer
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Gauge 1 */}
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 font-medium">Overall Score</span>
                  <div className="text-4xl font-extrabold text-emerald-400 my-2">84<span className="text-xs text-slate-500">/100</span></div>
                  <p className="text-[11px] text-emerald-300">Top 15% candidate profile</p>
                </div>
                {/* Gauge 2 */}
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 font-medium">ATS Compatibility</span>
                  <div className="text-4xl font-extrabold text-blue-400 my-2">82<span className="text-xs text-slate-500">%</span></div>
                  <p className="text-[11px] text-blue-300">Clean standard layout parsed</p>
                </div>
                {/* Gauge 3 */}
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 text-center">
                  <span className="text-xs text-slate-400 font-medium">Job Description Match</span>
                  <div className="text-4xl font-extrabold text-indigo-400 my-2">87<span className="text-xs text-slate-500">%</span></div>
                  <p className="text-[11px] text-indigo-300">12 of 14 key terms matched</p>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-200">2 Critical Missing Skills Detected</p>
                    <p className="text-[11px] text-slate-400">Spring Boot Microservices & Docker containerization</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-blue-400 hover:underline cursor-pointer">View Recommended Projects &rarr;</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-blue-400 uppercase tracking-widest">Workflow</h2>
            <p className="text-3xl font-extrabold text-white mt-2">How ResumeIQ Works</p>
            <p className="text-slate-400 text-sm mt-3">From raw PDF to interview invitations in 4 simple steps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Upload Resume", desc: "Drag & drop your existing PDF or DOCX resume. Our parser extracts all sections securely.", icon: FileSearch },
              { step: "02", title: "Select Target Role", desc: "Choose your target role (Java Developer, Full Stack, AI/ML, etc.) or paste a custom job description.", icon: Target },
              { step: "03", title: "AI Deep Analysis", desc: "Get instant scores for ATS compliance, skill coverage, keyword relevance, and section formatting.", icon: Sparkles },
              { step: "04", title: "Optimize & Track", desc: "Use AI bullet rewrites, learn missing skills, and build suggested projects to track score growth over time.", icon: TrendingUp },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500/40 transition-all relative group">
                  <span className="text-3xl font-black text-slate-800 group-hover:text-blue-500/20 transition-colors font-mono">{item.step}</span>
                  <div className="p-3 bg-blue-600/10 text-blue-400 rounded-xl w-fit my-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section id="features" className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-blue-400 uppercase tracking-widest">Capabilities</h2>
            <p className="text-3xl font-extrabold text-white mt-2">Comprehensive Career Toolkit</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "ATS Optimization Engine", desc: "Scan formatting issues, missing keywords, and structural flags to bypass applicant tracking filters.", icon: ShieldCheck },
              { title: "Skill Gap Matrix", desc: "Pinpoint missing technical skills required by recruiters for your specific target role.", icon: Target },
              { title: "AI Bullet Rewriter", desc: "Transform passive bullet points into quantified, achievement-focused statements with zero hallucinated facts.", icon: Zap },
              { title: "Job Description Matcher", desc: "Paste any job description to view side-by-side keyword matches and coverage percentage.", icon: FileSearch },
              { title: "Tailored Learning Roadmaps", desc: "Get structured weekly roadmaps to master missing skills with recommended resources.", icon: BookOpen },
              { title: "Hands-on Project Ideas", desc: "Build concrete projects designed to demonstrate your missing skills on your resume.", icon: FolderGit2 },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all">
                  <div className="p-3 bg-indigo-600/10 text-indigo-400 rounded-xl w-fit mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 bg-slate-950 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Why ResumeIQ</span>
              <h2 className="text-3xl font-extrabold text-white mt-2 leading-snug">
                Designed for Ambitious Engineers and Job Seekers
              </h2>
              <p className="text-sm text-slate-400 mt-4 leading-relaxed">
                Generic resumes get lost in recruiter inboxes. ResumeIQ analyzes your technical profile with LLM intelligence to give you actionable feedback, missing keywords, and project ideas that set you apart.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Never get rejected by ATS filters due to missing keywords or bad formatting",
                  "Know exactly what skills to learn next for your target role",
                  "Build impressive projects that fill resume gaps",
                  "Track your resume score improvements over time"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Proven Results</h4>
                  <p className="text-xs text-slate-400">Based on candidate score benchmarks</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">Resume ATS Pass Rate</span>
                    <span className="text-emerald-400">+42% Increase</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[84%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span className="text-slate-300">Job Description Skill Alignment</span>
                    <span className="text-blue-400">+38% Coverage</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full w-[87%]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-white">Ready to Boost Your Resume Score?</h2>
          <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto">
            Upload your resume now and get a full AI analysis report in less than 30 seconds.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg mt-8 text-sm"
          >
            <span>Start Free Analysis Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800/80 py-10 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="font-bold text-slate-300">ResumeIQ Platform</span>
            <span>&copy; 2026. All rights reserved.</span>
          </div>
          <div className="flex gap-6">
            <Link to="/login" className="hover:text-slate-300">Sign In</Link>
            <Link to="/register" className="hover:text-slate-300">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
