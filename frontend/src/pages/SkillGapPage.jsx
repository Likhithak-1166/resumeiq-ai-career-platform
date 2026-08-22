import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FileCheck2, AlertCircle, CheckCircle2, BookOpen, ArrowRight, UploadCloud } from 'lucide-react';

export default function SkillGapPage() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLatestAnalysis();
  }, []);

  const fetchLatestAnalysis = async () => {
    try {
      const res = await api.get('/analyses');
      if (res.data && res.data.length > 0) {
        setAnalysis(res.data[0]);
      }
    } catch (err) {
      console.error("Failed to load skill gaps:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-5xl">
          
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-6 h-6 text-blue-600" />
                <span>Skill Gap Matrix</span>
              </h1>
              {analysis && (
                <p className="text-xs text-slate-500 mt-1">
                  Target Role: <span className="font-bold text-slate-800">{analysis.target_role}</span>
                </p>
              )}
            </div>

            {analysis && (
              <Link
                to="/learning"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-all shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                <span>View Learning Roadmap</span>
              </Link>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="h-28 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-28 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          ) : !analysis ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center max-w-lg mx-auto space-y-4 my-8">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-full w-fit mx-auto">
                <FileCheck2 className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Skill Gap Analysis Found</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Upload your resume to discover your existing technical skills vs expected missing skill gaps.
              </p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-3 rounded-xl shadow transition-all"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Upload Resume Now</span>
              </Link>
            </div>
          ) : (
            <div className="space-y-8">
              
              {/* Existing Skills Matrix */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Existing Skills on Resume ({analysis.existing_skills?.length || 0})</span>
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {analysis.existing_skills?.map((sk, idx) => (
                    <span key={idx} className="px-3.5 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-semibold">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills Matrix */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  <span>Critical Missing Skills & Why They Matter ({analysis.missing_skills?.length || 0})</span>
                </h3>

                <div className="grid grid-cols-1 gap-4">
                  {analysis.missing_skills?.map((item, idx) => {
                    const isObj = typeof item === 'object';
                    const skillName = isObj ? item.skill : item;
                    const why = isObj ? item.why_it_matters : `Crucial competency required for ${analysis.target_role} roles.`;
                    const priority = isObj ? item.priority : (idx < 2 ? 'High' : 'Medium');
                    const steps = isObj ? item.suggested_learning_path : ['Read core documentation', 'Build CRUD API', 'Deploy project'];

                    return (
                      <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="space-y-2 max-w-2xl">
                          <div className="flex items-center gap-3">
                            <span className="text-base font-extrabold text-slate-900">{skillName}</span>
                            <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                              priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                            }`}>
                              {priority} Priority
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">{why}</p>

                          {steps && steps.length > 0 && (
                            <div className="pt-2">
                              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                                Suggested Action Path:
                              </span>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
                                {steps.map((st, i) => (
                                  <span key={i} className="flex items-center gap-1 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200">
                                    <span className="text-blue-600 font-mono font-bold">{i + 1}.</span>
                                    <span>{st}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="shrink-0 flex md:flex-col gap-2">
                          <Link
                            to="/learning"
                            className="flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                          >
                            <span>Learn {skillName}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

        </main>
      </div>
    </div>
  );
}
