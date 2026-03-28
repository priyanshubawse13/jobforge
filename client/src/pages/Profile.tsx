import React, { useState, useEffect } from "react";
import { fetchProfile, updateProfile } from "../services/api";
import { UserProfile } from "../types";

const Profile: React.FC = () => {
  const [p, setP] = useState<UserProfile|null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [skills, setSkills] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchProfile().then(r => { setP(r.data); setSkills(r.data.skills?.join(", ")||""); }).finally(() => setLoading(false)); }, []);

  const save = async () => {
    if (!p) return; setSaving(true);
    try {
      const sk = skills.split(",").map(s=>s.trim()).filter(Boolean);
      const { data } = await updateProfile({ name: p.name, phone: p.phone, skills: sk, preferences: p.preferences });
      setP(data); setEditing(false);
    } catch {} finally { setSaving(false); }
  };

  if (loading) return <p className="text-gray-400 text-center py-12">Loading...</p>;
  if (!p) return <p className="text-red-500 text-center py-12">Failed to load profile</p>;

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
        <button onClick={()=>editing?save():setEditing(true)} disabled={saving} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition disabled:opacity-50">
          {saving?"Saving...":editing?"Save Changes":"Edit Profile"}
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div><label className="text-sm font-medium text-gray-500">Name</label>{editing ? <input value={p.name} onChange={e=>setP({...p, name: e.target.value})} className="mt-1 w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" /> : <p className="text-gray-900 font-medium mt-1">{p.name}</p>}</div>
          <div><label className="text-sm font-medium text-gray-500">Email</label><p className="text-gray-900 mt-1">{p.email}</p></div>
          <div><label className="text-sm font-medium text-gray-500">Phone</label>{editing ? <input value={p.phone||""} onChange={e=>setP({...p, phone: e.target.value})} className="mt-1 w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" /> : <p className="text-gray-900 mt-1">{p.phone||"Not set"}</p>}</div>
        </div>

        <div><label className="text-sm font-medium text-gray-500">Skills</label>
          {editing ? <textarea value={skills} onChange={e=>setSkills(e.target.value)} className="mt-1 w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" rows={2} placeholder="React, Node.js, Python..." />
          : <div className="flex flex-wrap gap-1.5 mt-2">{p.skills.map(s => <span key={s} className="text-xs px-2 py-1 bg-brand-50 text-brand-700 rounded-full">{s}</span>)}</div>}
        </div>

        <div><label className="text-sm font-medium text-gray-500">Preferences</label>
          <div className="mt-2 space-y-2">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.preferences?.sponsorship} disabled={!editing} onChange={e=>setP({...p, preferences:{...p.preferences, sponsorship: e.target.checked}})} className="rounded" /> Requires H-1B Sponsorship</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.preferences?.remote} disabled={!editing} onChange={e=>setP({...p, preferences:{...p.preferences, remote: e.target.checked}})} className="rounded" /> Prefers Remote</label>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
