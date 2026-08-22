import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import api from '../services/api';
import { History, ArrowRight, ExternalLink } from 'lucide-react';

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyses();
  }, []);

  const fetchAnalyses = async () => {
    try {
      const res = await api.get('/analyses');
      setAnalyses(res.data);
    } catch (err) {
      console.error(err);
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
              <History className="w-6 h-6 text-blue-600" />
              <span>Analysis History</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Review all past resume scan evaluations and track your score evolution.
            </p>
          </div>

          {loading ? (
            <div className="space-y-3">
              <div className="h-16 bg-slate-200 animate-pulse rounded-xl"></div>
              <div className="h-16 bg-slate-200 animate-pulse rounded-xl"></div>
            </div>
          ) : analyses.length > 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-4">Date</th>
                      <th className="p-4">Target Role</th>
                      <th className="p-4">Overall Score</th>
                      <th className="p-4">ATS Score</th>
                      <th className="p-4">Job Match Score</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {analyses.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="p-4 font-mono text-slate-500">
                          {new Date(item.created_at).toLocaleDateString()}
                        </td>
                        <td className="p-4 font-bold text-slate-800">{item.target_role}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-blue-50 text-blue-700 font-extrabold rounded-lg border border-blue-100">
                            {item.overall_score}/100
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-100">
                            {item.ats_score}%
                          </span>
                        </td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 font-bold rounded-lg border border-indigo-100">
                            {item.job_match_score || item.overall_score}%
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <Link
                            to={`/analysis/${item.id}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                          >
                            <span>Open Report</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white p-12 rounded-2xl border border-slate-200 shadow-sm text-center text-slate-400 space-y-3">
              <History className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-xs">No analysis history recorded yet.</p>
              <Link to="/upload" className="text-xs font-bold text-blue-600 hover:underline inline-block">
                Upload your first resume &rarr;
              </Link>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
