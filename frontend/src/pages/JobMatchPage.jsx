import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Toast from '../components/Toast';
import api from '../services/api';
import { Target, Sparkles, CheckCircle2, XCircle, ArrowRight, Loader2 } from 'lucide-react';

export default function JobMatchPage() {
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState('');
  const [targetRole, setTargetRole] = useState('Java Developer');
  const [jobDescription, setJobDescription] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await api.get('/resumes');
      setResumes(res.data);
      if (res.data.length > 0) {
        setSelectedResumeId(res.data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMatch = async (e) => {
    e.preventDefault();
    if (!selectedResumeId) {
      setToast({ type: 'error', message: 'Please upload a resume first.' });
      return;
    }
    if (!jobDescription.trim()) {
      setToast({ type: 'error', message: 'Please paste a job description.' });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/job-match', {
        resume_id: parseInt(selectedResumeId),
        target_role: targetRole,
        job_description: jobDescription
      });
      setMatchResult(res.data);
      setToast({ type: 'success', message: 'Job Match analysis completed!' });
    } catch (err) {
      setToast({ type: 'error', message: err.response?.data?.detail || 'Job matching failed.' });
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
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Target className="w-6 h-6 text-indigo-600" />
              <span>Job Description Matcher</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Compare your resume against a specific target job posting to view keyword coverage and match score.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            
            {/* Form */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Select Resume Version
                </label>
                {resumes.length > 0 ? (
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.filename} ({new Date(r.created_at).toLocaleDateString()})
                      </option>
                    ))}
                  </select>
                ) : (
                  <p className="text-xs text-red-500">No resumes found. Please upload a resume first.</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Role Title
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Senior Backend Engineer"
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Paste Target Job Description
                </label>
                <textarea
                  rows={8}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                  placeholder="Paste the full job posting requirements and responsibilities here..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
                />
              </div>

              <button
                onClick={handleMatch}
                disabled={loading || !jobDescription.trim() || !selectedResumeId}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 rounded-xl shadow transition-all text-xs disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Matching Keywords...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Calculate Job Match Score</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Panel */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
              {matchResult ? (
                <div className="space-y-6">
                  
                  <div className="text-center p-6 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                    <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider">Job Match Score</span>
                    <div className="text-5xl font-black text-indigo-600 my-2">
                      {matchResult.match_score}<span className="text-lg text-slate-400">%</span>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">
                      {matchResult.match_score >= 80 ? 'Strong Candidate Match!' : 'Moderate Match - Add missing keywords to improve fit.'}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Matched Skills ({matchResult.matched_skills?.length || 0})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {matchResult.matched_skills?.map((sk, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-xs font-semibold">
                          ✓ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Missing Keywords from JD ({matchResult.missing_skills?.length || 0})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {matchResult.missing_skills?.map((sk, idx) => (
                        <span key={idx} className="px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs font-semibold">
                          ✗ {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {matchResult.recommendations?.length > 0 && (
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                      <h4 className="font-bold text-slate-800 mb-2">AI Match Suggestions</h4>
                      <ul className="space-y-1.5 text-slate-600">
                        {matchResult.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-indigo-600 font-bold">•</span>
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 p-8 space-y-3">
                  <Target className="w-12 h-12 text-slate-300" />
                  <p className="text-xs">Paste a target job description and click "Calculate Job Match Score" to see keyword alignment.</p>
                </div>
              )}
            </div>

          </div>

        </main>
      </div>

      {toast && <Toast type={toast.type} message={toast.message} onClose={() => setToast(null)} />}
    </div>
  );
}
