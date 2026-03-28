import React, { useState, useEffect } from "react";
import { fetchProfile, updateProfile, generatePDF } from "../services/api";
import { UserProfile } from "../types";

const ResumeBuilder: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile|null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [skills, setSkills] = useState("");
  const [summary, setSummary] = useState("");

  useEffect(() => {
    fetchProfile().then(r => {
      setProfile(r.data); setSkills(r.data.skills?.join(", ") || ""); setSummary(r.data.resumeSections?.summary || "");
    }).finally(() => setLoading(false));
  }, []);

  const save = async () => {
    if (!profile) return; setSaving(true);
    try {
      const sk = skills.split(",").map(s=>s.trim()).filter(Boolean);
      await updateProfile({ skills: sk, resumeSections: { ...profile.resumeSections, summary } });
      alert("Saved!");
    } catch {} finally { setSaving(false); }
  };

  const downloadPDF = async () => {
    try {
      const resp = await generatePDF();
      const url = window.URL.createObjectURL(new Blob([resp.data]));
      const a = document.createElement("a"); a.href = url; a.download = "resume.pdf"; a.click();
      window.URL.revokeObjectURL(url);
    } catch { alert("Failed to generate PDF. Make sure your profile is filled out."); }
  };

  if (loading) return <p className="text-gray-400 text-center py-12">Loading...</p>;

  return (
    <div className="max-w-3xl">
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1><p className="text-sm text-gray-500 mt-1">Build and export your resume as PDF</p></div>
        <div className="flex gap-3">
          <button onClick={save} disabled={saving} className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition">{saving ? "Saving..." : "Save"}</button>
          <button onClick={downloadPDF} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition flex items-center gap-2">📄 Export PDF</button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Contact Info</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-gray-500">Name:</span> <span className="font-medium">{profile?.name}</span></div>
            <div><span className="text-gray-500">Email:</span> <span className="font-medium">{profile?.email}</span></div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Professional Summary</h2>
          <textarea value={summary} onChange={e=>setSummary(e.target.value)} placeholder="Brief summary of your background and what you're looking for..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" rows={3} />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Technical Skills</h2>
          <textarea value={skills} onChange={e=>setSkills(e.target.value)} placeholder="React, TypeScript, Node.js, Python, Docker, AWS..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" rows={2} />
          <p className="text-xs text-gray-400 mt-2">Comma separated. These are matched against job listings for scoring.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Experience</h2>
          {profile?.experience && profile.experience.length > 0 ? (
            <div className="space-y-4">
              {profile.experience.map((exp, i) => (
                <div key={i} className="border border-gray-100 rounded-lg p-4">
                  <div className="flex justify-between"><span className="font-medium text-gray-900">{exp.title}</span><span className="text-xs text-gray-400">{exp.duration}</span></div>
                  <p className="text-sm text-gray-500">{exp.company}</p>
                  <ul className="mt-2 space-y-1">{exp.bullets.map((b,j) => <li key={j} className="text-sm text-gray-600">• {b}</li>)}</ul>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-gray-400">No experience added yet. Go to Profile to add your work history.</p>}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-3">Education</h2>
          {profile?.education && profile.education.length > 0 ? (
            <div className="space-y-2">
              {profile.education.map((edu, i) => (
                <div key={i} className="flex justify-between items-center py-2">
                  <div><span className="font-medium text-gray-900">{edu.degree}</span> — <span className="text-gray-600">{edu.school}</span></div>
                  <span className="text-sm text-gray-400">{edu.year}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-sm text-gray-400">No education added yet. Go to Profile to add.</p>}
        </div>
      </div>
    </div>
  );
};
export default ResumeBuilder;
