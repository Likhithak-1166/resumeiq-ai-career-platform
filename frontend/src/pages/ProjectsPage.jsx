import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { FolderGit2, CheckCircle2, UploadCloud } from 'lucide-react';

export default function ProjectsPage() {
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
      console.error("Failed to load project recommendations:", err);
    } finally {
      setLoading(false);
    }
  };

  const projects = analysis?.project_recommendations || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-5xl">
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <FolderGit2 className="w-6 h-6 text-amber-600" />
              <span>Recommended Portfolio Projects</span>
            </h1>
            {analysis && (
              <p className="text-xs text-slate-500 mt-1">
                Hands-on project ideas engineered to fill missing skills for <span className="font-bold text-slate-800">{analysis.target_role}</span>.
              </p>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="h-44 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-44 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          ) : !analysis || projects.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center max-w-lg mx-auto space-y-4 my-8">
              <div className="p-4 bg-amber-50 text-amber-600 rounded-full w-fit mx-auto">
                <FolderGit2 className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Project Recommendations Found</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Upload your resume to get tailored project ideas that demonstrate your missing skills to recruiters.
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
            <div className="grid grid-cols-1 gap-6">
              {projects.map((proj, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded border border-amber-100">
                        Recommended Project #{idx + 1}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 mt-1">{proj.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 leading-relaxed">{proj.description}</p>

                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                      Technologies & Tools:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {proj.tech_stack?.map((t, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-900 text-slate-100 rounded-lg text-xs font-bold font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {proj.key_features && proj.key_features.length > 0 && (
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                        Key Architectural Features:
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600">
                        {proj.key_features.map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-lg border border-slate-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-900">
                    <span className="font-bold">Why This Helps Your Career: </span>
                    {proj.why_it_helps}
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
