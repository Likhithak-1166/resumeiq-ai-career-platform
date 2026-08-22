import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { CircularGauge, ProgressBar } from '../components/ScoreGauge';
import api from '../services/api';
import {
  Sparkles,
  Printer,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Target,
  BookOpen,
  FolderGit2,
  ArrowRight,
  TrendingUp,
  Award
} from 'lucide-react';

export default function AnalysisDetailPage() {
  const { id } = useParams();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAnalysis();
  }, [id]);

  const fetchAnalysis = async () => {
    try {
      const res = await api.get(`/analyses/${id}`);
      setAnalysis(res.data);
    } catch (err) {
      setError('Failed to load analysis report.');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-8">
            <div className="animate-pulse space-y-6 max-w-5xl">
              <div className="h-20 bg-slate-200 rounded-2xl"></div>
              <div className="h-48 bg-slate-200 rounded-2xl"></div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-8 text-center py-20">
            <p className="text-red-500 font-bold">{error || 'Analysis record not found.'}</p>
            <Link to="/dashboard" className="text-xs text-blue-600 font-semibold hover:underline mt-4 inline-block">
              Return to Dashboard
            </Link>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-6xl">
          
          <div id="printable-report" className="space-y-8">
            
            {/* Top Bar Header */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    Target Role: {analysis.target_role}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {new Date(analysis.created_at).toLocaleDateString()}
                  </span>
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 mt-2">
                  AI Resume Analysis Report
                </h1>
              </div>

              <div className="flex items-center gap-3 no-print">
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2.5 rounded-xl border border-slate-300 transition-all"
                >
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>Download Report (PDF)</span>
                </button>
              </div>
            </div>

            {/* Overall Score Gauges & Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Overall Score Card */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Overall Score</span>
                <CircularGauge score={analysis.overall_score} size={140} strokeWidth={12} />
                <p className="text-xs text-slate-600 mt-2 font-medium">
                  {analysis.overall_score >= 80 ? 'Excellent resume profile!' : analysis.overall_score >= 60 ? 'Good foundation with room for keyword optimization.' : 'Needs significant revision.'}
                </p>
              </div>

              {/* ATS Compatibility & Job Match */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-center">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-blue-600" />
                      ATS Score
                    </span>
                    <span className="text-lg font-black text-blue-600">{analysis.ats_score}%</span>
                  </div>
                  <ProgressBar score={analysis.ats_score} label="" showPercentage={false} />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                      <Target className="w-4 h-4 text-indigo-600" />
                      Job Match Score
                    </span>
                    <span className="text-lg font-black text-indigo-600">{analysis.job_match_score || analysis.overall_score}%</span>
                  </div>
                  <ProgressBar score={analysis.job_match_score || analysis.overall_score} label="" showPercentage={false} />
                </div>
              </div>

              {/* Section Scores Progress */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4">Section Scores</h3>
                <ProgressBar score={analysis.section_scores?.summary} label="Summary" />
                <ProgressBar score={analysis.section_scores?.skills} label="Skills Matrix" />
                <ProgressBar score={analysis.section_scores?.experience} label="Experience Bullet Points" />
                <ProgressBar score={analysis.section_scores?.projects} label="Projects" />
                <ProgressBar score={analysis.section_scores?.education} label="Education" />
                <ProgressBar score={analysis.section_scores?.formatting} label="Formatting & Structure" />
              </div>

            </div>

            {/* Strengths vs Weaknesses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Strengths Card */}
              <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-200/80 shadow-sm">
                <h3 className="text-sm font-bold text-emerald-900 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Resume Strengths ({analysis.strengths?.length || 0})</span>
                </h3>
                <ul className="space-y-2.5">
                  {analysis.strengths?.map((str, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-emerald-800 leading-relaxed">
                      <span className="text-emerald-500 font-bold">•</span>
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses Card */}
              <div className="bg-amber-50/50 p-6 rounded-2xl border border-amber-200/80 shadow-sm">
                <h3 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  <span>Areas Needing Improvement ({analysis.weaknesses?.length || 0})</span>
                </h3>
                <ul className="space-y-2.5">
                  {analysis.weaknesses?.map((wk, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-amber-900 leading-relaxed">
                      <span className="text-amber-500 font-bold">•</span>
                      <span>{wk}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Existing vs Missing Skills */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-600" />
                <span>Skill Coverage Analysis for {analysis.target_role}</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Existing Skills Identified ({analysis.existing_skills?.length || 0})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.existing_skills?.map((sk, idx) => (
                      <span key={idx} className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold">
                        ✓ {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                    Missing Expected Skills ({analysis.missing_skills?.length || 0})
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {analysis.missing_skills?.map((item, idx) => (
                      <span key={idx} className="px-3 py-1 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-semibold">
                        ✗ {typeof item === 'string' ? item : item.skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Keyword Analysis Table */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-4">ATS Keyword Matrix</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Keyword / Term</th>
                      <th className="p-3">Found in Resume</th>
                      <th className="p-3">Importance</th>
                      <th className="p-3">Analysis Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {analysis.keyword_analysis?.map((kw, idx) => (
                      <tr key={idx}>
                        <td className="p-3 font-bold text-slate-800">{kw.keyword}</td>
                        <td className="p-3">
                          {kw.found ? (
                            <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-full">Yes</span>
                          ) : (
                            <span className="px-2.5 py-0.5 bg-red-50 text-red-700 font-bold rounded-full">No</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                            kw.importance === 'High' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {kw.importance}
                          </span>
                        </td>
                        <td className="p-3 text-slate-500">{kw.context}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* AI Improvement Suggestions */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                  <span>Actionable Improvement Recommendations</span>
                </h3>
                <Link to="/improvement" className="text-xs font-bold text-blue-600 hover:underline no-print">
                  Open Bullet Rewriter &rarr;
                </Link>
              </div>

              <div className="space-y-4">
                {analysis.improvement_suggestions?.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        item.category.includes('High') ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-xs font-bold text-slate-700">Section: {item.section}</span>
                    </div>
                    <p className="text-xs font-semibold text-slate-900 mb-1">{item.issue}</p>
                    <p className="text-xs text-slate-600 mb-2 leading-relaxed">{item.suggestion}</p>
                    {item.example && (
                      <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800">
                        <span className="text-blue-600 font-bold">Suggested Example: </span>"{item.example}"
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}
