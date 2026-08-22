import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { CircularGauge } from '../components/ScoreGauge';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  UploadCloud,
  Target,
  FileCheck2,
  Sparkles,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  FolderGit2,
  AlertCircle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/stats');
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching dashboard stats:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-7xl">
          
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-semibold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Career Dashboard</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Welcome back, {user?.name || 'Candidate'}!
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm mt-1">
                Here is your latest AI resume performance summary and career growth trajectory.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/upload"
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg transition-all"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Analyze New Resume</span>
              </Link>
            </div>
          </div>

          {loading ? (
            <div className="space-y-6">
              <div className="h-36 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-64 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          ) : (
            <>
              {/* Score Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Latest Score</span>
                    <div className="text-3xl font-black text-slate-900 mt-1">
                      {stats?.latest_resume_score || 0}
                      <span className="text-xs text-slate-400 font-normal"> /100</span>
                    </div>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-1">Overall Strength</p>
                  </div>
                  <CircularGauge score={stats?.latest_resume_score || 0} size={70} strokeWidth={7} />
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">ATS Compatibility</span>
                    <div className="text-3xl font-black text-blue-600 mt-1">
                      {stats?.latest_ats_score || 0}%
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mt-1">Parser Readability</p>
                  </div>
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl border border-blue-100">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Job Match</span>
                    <div className="text-3xl font-black text-indigo-600 mt-1">
                      {stats?.latest_job_match || 0}%
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mt-1">Target Role Fit</p>
                  </div>
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100">
                    <Target className="w-8 h-8" />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Missing Skill Gaps</span>
                    <div className="text-3xl font-black text-amber-600 mt-1">
                      {stats?.total_skill_gaps || 0}
                    </div>
                    <p className="text-[11px] text-amber-600 font-semibold mt-1">High Priority Gaps</p>
                  </div>
                  <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl border border-amber-100">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                </div>

              </div>

              {/* Score Improvement Progression Graph */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm mb-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-blue-600" />
                      <span>Resume Score Progression</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">Track how your score improves across resume revisions</p>
                  </div>

                  {stats?.score_history?.length > 1 && (
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      +{(stats.score_history[stats.score_history.length - 1].overall_score - stats.score_history[0].overall_score)} Points Gained
                    </span>
                  )}
                </div>

                {stats?.score_history && stats.score_history.length > 0 ? (
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats.score_history} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="version" stroke="#94a3b8" fontSize={12} />
                        <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                        />
                        <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                        <Line type="monotone" dataKey="overall_score" name="Overall Score" stroke="#2563eb" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
                        <Line type="monotone" dataKey="ats_score" name="ATS Score" stroke="#059669" strokeWidth={2.5} strokeDasharray="4 4" dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="py-12 text-center text-slate-400 text-xs">
                    No resume analysis runs recorded yet. Upload a resume to start tracking scores.
                  </div>
                )}
              </div>

              {/* Quick Actions & Recent Activity Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Recent Analyses List */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-slate-900">Recent Analyses</h3>
                    <Link to="/history" className="text-xs font-semibold text-blue-600 hover:underline">
                      View All &rarr;
                    </Link>
                  </div>

                  {stats?.recent_analyses && stats.recent_analyses.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {stats.recent_analyses.map((item) => (
                        <div key={item.id} className="py-3.5 flex items-center justify-between gap-4">
                          <div>
                            <p className="text-xs font-bold text-slate-800">{item.target_role}</p>
                            <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                              {new Date(item.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-xs font-extrabold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                              Overall: {item.overall_score}/100
                            </span>
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-100">
                              ATS: {item.ats_score}%
                            </span>
                            <Link
                              to={`/history`}
                              className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                            >
                              <ArrowRight className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-slate-400 text-xs">
                      You haven't uploaded any resumes yet.
                    </div>
                  )}
                </div>

                {/* Quick Actions Shortcuts */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
                  <h3 className="text-sm font-bold text-slate-900 mb-4">Quick Tools</h3>
                  <div className="space-y-3">
                    <Link
                      to="/upload"
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-blue-500/50 hover:bg-blue-50/50 transition-all group"
                    >
                      <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:scale-105 transition-transform">
                        <UploadCloud className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Upload Resume</p>
                        <p className="text-[11px] text-slate-500">PDF or DOCX parsing</p>
                      </div>
                    </Link>

                    <Link
                      to="/job-match"
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-indigo-500/50 hover:bg-indigo-50/50 transition-all group"
                    >
                      <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg group-hover:scale-105 transition-transform">
                        <Target className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Job Match Tool</p>
                        <p className="text-[11px] text-slate-500">Compare with JD keywords</p>
                      </div>
                    </Link>

                    <Link
                      to="/improvement"
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-emerald-500/50 hover:bg-emerald-50/50 transition-all group"
                    >
                      <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg group-hover:scale-105 transition-transform">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">AI Section Rewriter</p>
                        <p className="text-[11px] text-slate-500">ATS & Impact rewrites</p>
                      </div>
                    </Link>

                    <Link
                      to="/projects"
                      className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:border-amber-500/50 hover:bg-amber-50/50 transition-all group"
                    >
                      <div className="p-2 bg-amber-100 text-amber-600 rounded-lg group-hover:scale-105 transition-transform">
                        <FolderGit2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">Recommended Projects</p>
                        <p className="text-[11px] text-slate-500">Bridge your missing skills</p>
                      </div>
                    </Link>
                  </div>
                </div>

              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
