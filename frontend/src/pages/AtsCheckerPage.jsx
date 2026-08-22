import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { CircularGauge } from '../components/ScoreGauge';
import api from '../services/api';
import { ShieldCheck, CheckCircle2, AlertCircle, UploadCloud, ArrowRight, FileText } from 'lucide-react';

export default function AtsCheckerPage() {
  const [latestAnalysis, setLatestAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLatestAnalysis();
  }, []);

  const fetchLatestAnalysis = async () => {
    try {
      const res = await api.get('/analyses');
      if (res.data && res.data.length > 0) {
        setLatestAnalysis(res.data[0]);
      }
    } catch (err) {
      console.error("Failed to load ATS analysis:", err);
    } finally {
      setLoading(false);
    }
  };

  const atsScore = latestAnalysis ? latestAnalysis.ats_score : 0;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-5xl">
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-blue-600" />
              <span>ATS Compatibility Checker</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Evaluate applicant tracking system readability, keyword compliance, and layout structure.
            </p>
          </div>

          {loading ? (
            <div className="space-y-6">
              <div className="h-44 bg-slate-200 animate-pulse rounded-2xl"></div>
              <div className="h-48 bg-slate-200 animate-pulse rounded-2xl"></div>
            </div>
          ) : !latestAnalysis ? (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center max-w-lg mx-auto space-y-4 my-8">
              <div className="p-4 bg-blue-50 text-blue-600 rounded-full w-fit mx-auto">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No Resume Scans Found</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Upload your resume to calculate your ATS Compatibility Score and detect formatting or keyword issues.
              </p>
              <Link
                to="/upload"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-5 py-3 rounded-xl shadow transition-all"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Upload Resume for ATS Scan</span>
              </Link>
            </div>
          ) : (
            <>
              {/* ATS Metric Header */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">ATS Score</span>
                  <CircularGauge score={atsScore} size={130} strokeWidth={10} />
                  <span className={`text-xs font-bold mt-2 ${atsScore >= 75 ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {atsScore >= 75 ? 'High ATS Pass Likelihood' : 'Needs Keyword Optimization'}
                  </span>
                </div>

                <div className="md:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-center">
                  <span className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
                    Target Role: {latestAnalysis.target_role}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-2">ATS Compliance Analysis</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    Applicant Tracking Systems (ATS) convert PDF/DOCX resumes into plain text chunks to rank applicants by keyword matching and clear section hierarchy.
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                    <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Text Parsing Validated</span>
                    </div>
                    <div className="p-3 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{latestAnalysis.existing_skills?.length || 0} Key Skills Detected</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic GOOD vs NEEDS IMPROVEMENT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Good / Strengths */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-emerald-900 flex items-center gap-2 mb-4">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>GOOD: ATS Friendly Strengths ({latestAnalysis.strengths?.length || 0})</span>
                  </h3>
                  <ul className="space-y-3 text-xs text-slate-700">
                    {latestAnalysis.strengths?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Needs Improvement / Weaknesses */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                  <h3 className="text-sm font-bold text-amber-900 flex items-center gap-2 mb-4">
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    <span>NEEDS IMPROVEMENT ({latestAnalysis.weaknesses?.length || 0})</span>
                  </h3>
                  <ul className="space-y-3 text-xs text-slate-700">
                    {latestAnalysis.weaknesses?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-amber-500 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </>
          )}

        </main>
      </div>
    </div>
  );
}
