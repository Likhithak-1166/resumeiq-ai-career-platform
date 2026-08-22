import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Toast from '../components/Toast';
import api from '../services/api';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Sparkles, ArrowRight, Loader2 } from 'lucide-react';

const PRESET_ROLES = [
  "Java Developer",
  "Full Stack Developer",
  "Software Engineer",
  "Data Analyst",
  "AI/ML Engineer",
  "Cloud Engineer",
  "Frontend Developer",
  "Backend Developer"
];

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [targetRole, setTargetRole] = useState('Java Developer');
  const [customRole, setCustomRole] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (uploadedFile) => {
    const ext = uploadedFile.name.split('.').pop().toLowerCase();
    if (!['pdf', 'docx'].includes(ext)) {
      setToast({ type: 'error', message: 'Invalid file format. Please upload a PDF or DOCX file.' });
      return;
    }
    if (uploadedFile.size > 10 * 1024 * 1024) {
      setToast({ type: 'error', message: 'File size exceeds 10 MB limit.' });
      return;
    }
    setFile(uploadedFile);
    setToast({ type: 'success', message: `File "${uploadedFile.name}" selected.` });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setToast({ type: 'error', message: 'Please select or drop a resume file first.' });
      return;
    }

    const finalRole = targetRole === 'Custom' ? customRole.trim() : targetRole;
    if (!finalRole) {
      setToast({ type: 'error', message: 'Please specify a valid target job role.' });
      return;
    }

    setLoading(true);

    try {
      // Step 1: Upload resume & extract text
      const formData = new FormData();
      formData.append('file', file);
      
      const uploadRes = await api.post('/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      const resumeId = uploadRes.data.id;

      // Step 2: Trigger AI Analysis
      const analysisRes = await api.post(`/resumes/${resumeId}/analyze`, {
        target_role: finalRole,
        job_description: jobDescription.trim() || null
      });

      setToast({ type: 'success', message: 'Resume analyzed successfully!' });
      
      // Navigate to Analysis Detail view
      setTimeout(() => {
        navigate(`/analysis/${analysisRes.data.id}`);
      }, 500);

    } catch (err) {
      console.error("Upload error:", err);
      setToast({
        type: 'error',
        message: err.response?.data?.detail || 'Failed to upload or analyze resume. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-8 max-w-4xl">
          
          <div className="mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
              <UploadCloud className="w-6 h-6 text-blue-600" />
              <span>Upload & Analyze Resume</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Extract resume text, select your target role, and let AI evaluate your profile against ATS benchmarks.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Step 1: File Uploader Area */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                1. Upload Resume Document (PDF / DOCX)
              </label>

              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
                  dragActive
                    ? 'border-blue-500 bg-blue-50/50'
                    : file
                    ? 'border-emerald-400 bg-emerald-50/30'
                    : 'border-slate-300 hover:border-blue-400 bg-slate-50/50'
                }`}
              >
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                {file ? (
                  <div className="flex flex-col items-center justify-center space-y-2">
                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <p className="text-sm font-bold text-slate-900">{file.name}</p>
                    <p className="text-xs text-slate-500 font-mono">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                    <span className="text-xs text-blue-600 font-semibold hover:underline">
                      Click or drag to replace file
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl">
                      <UploadCloud className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">
                        Drag and drop your resume file here, or <span className="text-blue-600 hover:underline">Browse</span>
                      </p>
                      <p className="text-xs text-slate-400 mt-1">Supports PDF & DOCX formats up to 10 MB</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 2: Target Job Role Selection */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                2. Select Target Job Role
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {PRESET_ROLES.map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => { setTargetRole(role); setCustomRole(''); }}
                    className={`p-3 rounded-xl text-xs font-semibold text-center border transition-all ${
                      targetRole === role
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>

              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setTargetRole('Custom')}
                  className={`text-xs font-semibold text-blue-600 hover:underline mb-2 block ${targetRole === 'Custom' ? 'font-bold' : ''}`}
                >
                  + Or enter a Custom Job Role
                </button>
                {targetRole === 'Custom' && (
                  <input
                    type="text"
                    required
                    value={customRole}
                    onChange={(e) => setCustomRole(e.target.value)}
                    placeholder="e.g. Cybersecurity Engineer, DevOps Specialist..."
                    className="w-full p-3 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            </div>

            {/* Step 3: Optional Job Description Paste */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  3. Paste Target Job Description (Optional)
                </label>
                <span className="text-[11px] text-slate-400 font-medium">Improves Keyword Match Accuracy</span>
              </div>
              <textarea
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job posting text here to evaluate specific keyword alignment..."
                className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-xl text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
              />
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading || !file}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl shadow-lg transition-all text-sm disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Extracting Text & Running AI Analysis...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Analyze Resume Now</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

          </form>

        </main>
      </div>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
