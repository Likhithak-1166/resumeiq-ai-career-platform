import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Toast from '../components/Toast';
import api from '../services/api';
import { Sparkles, Copy, Check, ShieldAlert, RefreshCw, FileText } from 'lucide-react';

export default function ImprovementPage() {
  const [resumes, setResumes] = useState([]);
  const [originalText, setOriginalText] = useState("Developed a website using HTML, CSS and JavaScript.");
  const [sectionType, setSectionType] = useState("bullet_point");
  const [targetRole, setTargetRole] = useState("Software Engineer");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copiedType, setCopiedType] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await api.get('/resumes');
      setResumes(res.data);
    } catch (err) {
      console.error("Failed to load resumes:", err);
    }
  };

  const handleSelectResumeBullet = (resObj) => {
    if (resObj && resObj.parsed_sections?.summary) {
      setOriginalText(resObj.parsed_sections.summary);
      setToast({ type: 'info', message: 'Loaded summary from resume.' });
    } else if (resObj && resObj.parsed_sections?.experience?.length > 0) {
      setOriginalText(resObj.parsed_sections.experience[0]);
      setToast({ type: 'info', message: 'Loaded experience line from resume.' });
    }
  };

  const handleImprove = async (e) => {
    e.preventDefault();
    if (!originalText.trim()) {
      setToast({ type: 'error', message: 'Original text cannot be empty.' });
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/resume/improve', {
        original_text: originalText,
        section_type: sectionType,
        target_role: targetRole
      });
      setResult(res.data);
      setToast({ type: 'success', message: 'AI rewrites generated successfully!' });
    } catch (err) {
      setToast({ type: 'error', message: err.response?.data?.detail || 'Failed to improve text.' });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setToast({ type: 'success', message: 'Copied to clipboard!' });
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-5xl">
          
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-blue-600" />
              <span>AI Resume Bullet & Section Rewriter</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Enhance wording, impact, and ATS readability while guaranteeing zero hallucinated fake facts.
            </p>
          </div>

          {/* Safety Rule Banner */}
          <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-200 text-xs flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-blue-900">Strict Fact Integrity Standard</p>
              <p className="text-blue-700 mt-0.5">
                The AI never fabricates fake work experience, unverified skills, or metrics. It solely refines action verbs and sentence structure based on your input.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Input Form */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              
              {resumes.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Quick Import from Uploaded Resume
                  </label>
                  <select
                    onChange={(e) => {
                      const found = resumes.find(r => r.id === parseInt(e.target.value));
                      if (found) handleSelectResumeBullet(found);
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900"
                  >
                    <option value="">-- Choose uploaded resume text --</option>
                    {resumes.map(r => (
                      <option key={r.id} value={r.id}>{r.filename}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Target Role Context
                </label>
                <input
                  type="text"
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  placeholder="e.g. Java Developer, Full Stack..."
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Section Type
                </label>
                <select
                  value={sectionType}
                  onChange={(e) => setSectionType(e.target.value)}
                  className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="bullet_point">Experience Bullet Point</option>
                  <option value="summary">Professional Summary</option>
                  <option value="project">Project Description</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Original Text / Bullet Point
                </label>
                <textarea
                  rows={6}
                  value={originalText}
                  onChange={(e) => setOriginalText(e.target.value)}
                  placeholder="Paste your original bullet point or sentence here..."
                  className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400 font-mono"
                />
              </div>

              <button
                onClick={handleImprove}
                disabled={loading || !originalText.trim()}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl shadow transition-all text-xs disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Optimizing Wording...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Suggestions</span>
                  </>
                )}
              </button>
            </div>

            {/* Results Column */}
            <div className="space-y-4">
              
              {result ? (
                <>
                  {/* ATS-Friendly Option */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100 uppercase tracking-wider">
                        ATS-Friendly Version
                      </span>
                      <button
                        onClick={() => copyToClipboard(result.ats_friendly, 'ats')}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 p-1 font-semibold"
                      >
                        {copiedType === 'ats' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedType === 'ats' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-mono bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                      "{result.ats_friendly}"
                    </p>
                  </div>

                  {/* Achievement-Focused Option */}
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100 uppercase tracking-wider">
                        Achievement-Focused Version
                      </span>
                      <button
                        onClick={() => copyToClipboard(result.achievement_focused, 'achievement')}
                        className="flex items-center gap-1 text-xs text-slate-500 hover:text-emerald-600 p-1 font-semibold"
                      >
                        {copiedType === 'achievement' ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                        <span>{copiedType === 'achievement' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-slate-800 leading-relaxed font-mono bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                      "{result.achievement_focused}"
                    </p>
                  </div>

                  {/* Improvements List */}
                  {result.improvements_made?.length > 0 && (
                    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-xs">
                      <h4 className="font-bold text-slate-800 mb-2">Enhancements Applied:</h4>
                      <ul className="space-y-1 text-slate-600">
                        {result.improvements_made.map((imp, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="text-emerald-500 font-bold">•</span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <div className="bg-white h-full p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center text-slate-400 space-y-3">
                  <Sparkles className="w-10 h-10 text-slate-300" />
                  <p className="text-xs">Click "Generate AI Suggestions" to receive ATS-compliant and achievement-driven rewrites.</p>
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
