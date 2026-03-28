import React, { useState } from "react";
import { autoApplyPreview, autoApplyRun, fetchProfile, updateProfile } from "../services/api";
import { Job } from "../types";

const AutoApply: React.FC = () => {
  const [preview, setPreview] = useState<Job[]>([]);
  const [threshold, setThreshold] = useState(70);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{applied:number;totalScanned:number}|null>(null);
  const [step, setStep] = useState<"config"|"preview"|"done">("config");

  const loadPreview = async () => {
    setLoading(true);
    try {
      await updateProfile({ preferences: { autoApplyThreshold: threshold, sponsorship: true, remote: true } });
      const { data } = await autoApplyPreview();
      setPreview(data.jobs || []); setStep("preview");
    } catch (e: any) { alert(e.response?.data?.error || "Failed"); }
    finally { setLoading(false); }
  };

  const runAutoApply = async () => {
    if (!window.confirm(`Auto-apply to ${preview.length} jobs?`)) return;
    setLoading(true);
    try {
      const { data } = await autoApplyRun();
      setResult(data); setStep("done");
    } catch (e: any) { alert(e.response?.data?.error || "Failed"); }
    finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-1">⚡ Auto Apply</h1>
      <p className="text-sm text-gray-500 mb-6">Automatically apply to jobs that match your profile above a set threshold</p>

      {step === "config" && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Configure Auto-Apply</h2>
          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700">Match Threshold: <span className="text-brand-600 font-bold">{threshold}%</span></label>
            <input type="range" min={30} max={95} value={threshold} onChange={e=>setThreshold(parseInt(e.target.value))} className="w-full mt-2 accent-brand-600" />
            <div className="flex justify-between text-xs text-gray-400 mt-1"><span>30% (More jobs)</span><span>95% (Fewer, better fit)</span></div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-amber-800 font-medium">⚠️ How it works</p>
            <p className="text-xs text-amber-700 mt-1">Auto-apply will scan all available jobs, filter by your visa sponsorship preference, and apply to every job with a match score above {threshold}%. Only jobs you haven't already applied to will be included.</p>
          </div>
          <button onClick={loadPreview} disabled={loading} className="w-full py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition disabled:opacity-50">
            {loading ? "Scanning jobs..." : "Preview Matching Jobs"}
          </button>
        </div>
      )}

      {step === "preview" && (
        <div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 mb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-gray-900">Found {preview.length} matching jobs</h2>
              <button onClick={()=>setStep("config")} className="text-sm text-gray-500 hover:text-gray-700">← Back</button>
            </div>
            {preview.length === 0 ? (
              <p className="text-gray-400 text-sm">No jobs match your threshold. Try lowering it.</p>
            ) : (
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {preview.map(j => (
                  <div key={j._id} className="flex items-center justify-between py-2 border-b border-gray-100">
                    <div><p className="text-sm font-medium text-gray-900">{j.title}</p><p className="text-xs text-gray-500">{j.company}</p></div>
                    <span className="text-sm font-semibold text-green-600">{j.matchScore}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          {preview.length > 0 && (
            <button onClick={runAutoApply} disabled={loading} className="w-full py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50">
              {loading ? "Applying..." : `⚡ Auto-Apply to ${preview.length} Jobs`}
            </button>
          )}
        </div>
      )}

      {step === "done" && result && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
          <div className="text-5xl mb-4">🎉</div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Auto-Apply Complete!</h2>
          <p className="text-gray-500 mb-6">Applied to <span className="font-bold text-brand-600">{result.applied}</span> jobs out of {result.totalScanned} scanned</p>
          <div className="flex gap-3 justify-center">
            <button onClick={()=>{setStep("config");setResult(null);}} className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50">Run Again</button>
            <a href="/tracker" className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">View in Tracker →</a>
          </div>
        </div>
      )}
    </div>
  );
};
export default AutoApply;
