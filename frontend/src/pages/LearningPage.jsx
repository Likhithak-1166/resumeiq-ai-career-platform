import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { BookOpen, Clock, ExternalLink, UploadCloud, Sparkles } from 'lucide-react';

export default function LearningPage() {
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
      console.error("Failed to load learning roadmap:", err);
    } finally {
      setLoading(false);
    }
  };

  const recs = analysis?.learning_recommendations || [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-5xl">
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-blue-600" />
              <span>Personalized Learning Roadmap</span>
            </h1>
            {analysis && (
              <p className="text-xs text-slate-500 mt-1">
                Structured study plan designed to master missing skills for <span className="font-bold text-slate-800">{analysis.target_role}</span>.
              </p>
            )}
          </div>

          {loading ? (
            <div className="space-y-4">
              <div className="h-40 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-40 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          ) : !analysis || recs.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center max-w-lg mx-auto space-y-4 my-8">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-full w-fit mx-auto">
                <BookOpen className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Learning Roadmap Available</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Upload your resume to generate a personalized step-by-step learning roadmap for your target role.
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
            <div className="space-y-6">
              {recs.map((rec, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 font-extrabold text-sm flex items-center justify-center border border-blue-100">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="text-base font-extrabold text-slate-900">{rec.skill}</h3>
                        <span className="text-xs text-slate-500 font-medium">Target Level: {rec.level}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1 rounded-full border border-slate-200">
                      <Clock className="w-3.5 h-3.5 text-blue-600" />
                      <span>Est. Duration: {rec.estimated_weeks} Weeks</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                        Core Topics & Concepts to Master:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {rec.topics?.map((tp, tIdx) => (
                          <span key={tIdx} className="px-3 py-1 bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-medium">
                            • {tp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {rec.recommended_resources && rec.recommended_resources.length > 0 && (
                      <div className="pt-2">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
                          Recommended Learning Resources:
                        </span>
                        <div className="flex flex-wrap gap-2 text-xs">
                          {rec.recommended_resources.map((res, rIdx) => (
                            <span key={rIdx} className="flex items-center gap-1.5 text-blue-600 font-semibold bg-blue-50/70 px-3 py-1 rounded-lg border border-blue-100">
                              <ExternalLink className="w-3 h-3" />
                              <span>{res}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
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
