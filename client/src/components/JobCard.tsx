import React from "react";
import { Job } from "../types";

const JobCard: React.FC<{ job: Job; onSave: (id: string) => void; onApply: (id: string) => void }> = ({ job, onSave, onApply }) => {
  const daysAgo = Math.floor((Date.now() - new Date(job.postedAt).getTime()) / 86400000);
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-[15px] group-hover:text-brand-600 transition">{job.title}</h3>
          <p className="text-gray-500 text-sm mt-0.5">{job.company} · {job.location}</p>
        </div>
        {job.matchScore !== undefined && job.matchScore > 0 && (
          <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${job.matchScore >= 60 ? "bg-green-50 text-green-700" : job.matchScore >= 35 ? "bg-amber-50 text-amber-700" : "bg-gray-100 text-gray-500"}`}>
            {job.matchScore}% match
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 mb-3">
        {job.sponsorship && <span className="text-[11px] px-2 py-0.5 bg-blue-50 text-blue-700 rounded-full font-medium">H-1B Sponsor</span>}
        {job.remote && <span className="text-[11px] px-2 py-0.5 bg-purple-50 text-purple-700 rounded-full font-medium">Remote</span>}
        <span className="text-[11px] px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">{job.experienceLevel}</span>
        {job.salary && <span className="text-[11px] px-2 py-0.5 bg-green-50 text-green-700 rounded-full">${Math.round(job.salary.min/1000)}k-${Math.round(job.salary.max/1000)}k</span>}
      </div>
      <div className="flex flex-wrap gap-1 mb-4">
        {job.techStack.slice(0, 5).map(t => <span key={t} className="text-[10px] px-1.5 py-0.5 bg-gray-50 text-gray-600 rounded border border-gray-200">{t}</span>)}
        {job.techStack.length > 5 && <span className="text-[10px] text-gray-400">+{job.techStack.length-5}</span>}
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-400">{daysAgo === 0 ? "Today" : `${daysAgo}d ago`}</span>
        <div className="flex gap-2">
          <button onClick={() => onSave(job._id)} className="text-xs px-3 py-1.5 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition font-medium">Save</button>
          <button onClick={() => onApply(job._id)} className="text-xs px-3 py-1.5 bg-brand-600 text-white rounded-lg hover:bg-brand-700 transition font-medium">Quick Apply</button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
