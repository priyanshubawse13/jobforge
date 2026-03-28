import React, { useState, useEffect } from "react";
import { fetchProfile, updateProfile } from "../services/api";

const VisaTracker: React.FC = () => {
  const [visa, setVisa] = useState<any>({ status: "F-1", notes: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProfile().then(r => setVisa(r.data.visa || { status: "F-1", notes: "" })).finally(() => setLoading(false)); }, []);

  const save = async () => { setSaving(true); try { await updateProfile({ visa }); alert("Saved!"); } catch {} finally { setSaving(false); } };

  if (loading) return <p className="text-gray-400 text-center py-12">Loading...</p>;

  const deadlines = [
    { label: "OPT Application", desc: "Apply 90 days before graduation, no earlier than 365 days", color: "bg-blue-50 text-blue-700 border-blue-200" },
    { label: "STEM OPT Extension", desc: "Apply up to 90 days before OPT expiration if STEM degree", color: "bg-purple-50 text-purple-700 border-purple-200" },
    { label: "H-1B Registration", desc: "March 1-18 annually (employer-sponsored)", color: "bg-green-50 text-green-700 border-green-200" },
    { label: "H-1B Cap Season", desc: "October 1 start date for approved petitions", color: "bg-amber-50 text-amber-700 border-amber-200" },
    { label: "60-Day Grace Period", desc: "After OPT/employment ends, 60 days to depart, transfer, or change status", color: "bg-red-50 text-red-700 border-red-200" },
  ];

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">🛂 Visa & Immigration</h1><p className="text-sm text-gray-500 mt-1">Track your visa timeline and deadlines</p></div>
        <button onClick={save} disabled={saving} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition">{saving ? "Saving..." : "Save Changes"}</button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Your Visa Status</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700">Current Status</label>
            <select value={visa.status} onChange={e => setVisa({...visa, status: e.target.value})} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm">
              <option>F-1</option><option>OPT</option><option>STEM OPT</option><option>H-1B</option><option>H-4 EAD</option><option>L-1</option><option>Green Card</option><option>Citizen</option><option>Other</option>
            </select>
          </div>
          <div><label className="text-sm font-medium text-gray-700">OPT Start Date</label><input type="date" value={visa.optStartDate?.slice(0,10)||""} onChange={e=>setVisa({...visa, optStartDate: e.target.value})} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" /></div>
          <div><label className="text-sm font-medium text-gray-700">STEM Extension End</label><input type="date" value={visa.stemExtensionEnd?.slice(0,10)||""} onChange={e=>setVisa({...visa, stemExtensionEnd: e.target.value})} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" /></div>
          <div><label className="text-sm font-medium text-gray-700">H-1B Lottery Year</label><input type="number" placeholder="2027" value={visa.h1bLotteryYear||""} onChange={e=>setVisa({...visa, h1bLotteryYear: parseInt(e.target.value)||undefined})} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm" /></div>
        </div>
        <div className="mt-4"><label className="text-sm font-medium text-gray-700">Notes</label><textarea value={visa.notes} onChange={e=>setVisa({...visa, notes: e.target.value})} placeholder="Any important notes about your immigration timeline..." className="mt-1 w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm" rows={3} /></div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Key Immigration Deadlines</h2>
        <div className="space-y-3">
          {deadlines.map((d, i) => (
            <div key={i} className={`rounded-lg border p-4 ${d.color}`}>
              <p className="font-medium text-sm">{d.label}</p>
              <p className="text-xs mt-1 opacity-80">{d.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default VisaTracker;
