import React, { useState, useEffect } from "react";
import { fetchApplications, updateApplication, deleteApplication } from "../services/api";
import { Application } from "../types";

const COLS = [
  { key: "saved", label: "Saved", color: "border-gray-300", bg: "bg-gray-50" },
  { key: "applied", label: "Applied", color: "border-blue-400", bg: "bg-blue-50" },
  { key: "screening", label: "Screening", color: "border-yellow-400", bg: "bg-yellow-50" },
  { key: "interview", label: "Interview", color: "border-purple-400", bg: "bg-purple-50" },
  { key: "offer", label: "Offer 🎉", color: "border-green-400", bg: "bg-green-50" },
  { key: "rejected", label: "Rejected", color: "border-red-300", bg: "bg-red-50" },
];

const Tracker: React.FC = () => {
  const [apps, setApps] = useState<Application[]>([]); const [loading, setLoading] = useState(true);
  useEffect(() => { fetchApplications().then(r => setApps(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

  const move = async (id: string, status: string) => {
    try { await updateApplication(id, { status }); setApps(prev => prev.map(a => a._id === id ? { ...a, status } : a)); } catch {}
  };
  const remove = async (id: string) => {
    if (!window.confirm("Remove this application?")) return;
    try { await deleteApplication(id); setApps(prev => prev.filter(a => a._id !== id)); } catch {}
  };

  if (loading) return <p className="text-gray-400 text-center py-12">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Application Tracker</h1>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLS.map(col => {
          const colApps = apps.filter(a => a.status === col.key);
          return (
            <div key={col.key} className="min-w-[240px] flex-1">
              <div className={`rounded-t-xl border-t-2 ${col.color} ${col.bg} p-3`}>
                <h3 className="text-sm font-semibold text-gray-700">{col.label} <span className="text-gray-400 font-normal">({colApps.length})</span></h3>
              </div>
              <div className="bg-gray-50/50 rounded-b-xl p-2 space-y-2 min-h-[300px] border border-gray-200 border-t-0">
                {colApps.map(a => (
                  <div key={a._id} className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm hover:shadow-md transition">
                    <p className="text-sm font-medium text-gray-900 truncate">{a.jobId?.title}</p>
                    <p className="text-xs text-gray-500 truncate">{a.jobId?.company}</p>
                    {a.autoApplied && <span className="inline-block text-[10px] bg-amber-50 text-amber-700 px-1.5 py-0.5 rounded mt-1">⚡ Auto-applied</span>}
                    {a.notes && <p className="text-xs text-gray-400 mt-1 truncate">{a.notes}</p>}
                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
                      <select value={a.status} onChange={e => move(a._id, e.target.value)} className="text-[11px] bg-gray-50 border border-gray-200 rounded px-1.5 py-0.5 text-gray-600">
                        {COLS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                      </select>
                      <button onClick={() => remove(a._id)} className="text-gray-300 hover:text-red-500 text-xs transition">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Tracker;
