import React, { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import { fetchJobs, createApplication } from "../services/api";
import { Job } from "../types";

const JobBoard: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]); const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [filters, setFilters] = useState({ search: "", sponsorship: true, remote: false, experience: "", sort: "newest" });

  const load = async () => {
    setLoading(true);
    try {
      const p: Record<string,string> = { limit: "20" };
      if (filters.search) p.search = filters.search;
      if (filters.sponsorship) p.sponsorship = "true";
      if (filters.remote) p.remote = "true";
      if (filters.experience) p.experience = filters.experience;
      p.sort = filters.sort;
      const { data } = await fetchJobs(p);
      setJobs(data.jobs || []); setTotal(data.pagination?.total || 0);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []); // eslint-disable-line

  const handleSave = async (id: string) => { try { await createApplication(id, "", "saved"); alert("Saved!"); } catch (e:any) { alert(e.response?.data?.error || "Error"); } };
  const handleApply = async (id: string) => { try { await createApplication(id, "", "applied"); alert("Applied!"); } catch (e:any) { alert(e.response?.data?.error || "Error"); } };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div><h1 className="text-2xl font-bold text-gray-900">Jobs</h1><p className="text-sm text-gray-500 mt-1">{total} positions found</p></div>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap gap-3 items-center">
          <input type="text" placeholder="Search by title, company, or skill..." value={filters.search} onChange={e=>setFilters({...filters, search: e.target.value})} className="flex-1 min-w-[240px] px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" />
          <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={filters.sponsorship} onChange={e=>setFilters({...filters, sponsorship: e.target.checked})} className="rounded border-gray-300 text-brand-600 focus:ring-brand-500" />H-1B Sponsor</label>
          <label className="flex items-center gap-2 text-sm text-gray-600"><input type="checkbox" checked={filters.remote} onChange={e=>setFilters({...filters, remote: e.target.checked})} className="rounded border-gray-300 text-brand-600 focus:ring-brand-500" />Remote</label>
          <select value={filters.experience} onChange={e=>setFilters({...filters, experience: e.target.value})} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
            <option value="">All Levels</option><option value="intern">Intern</option><option value="entry">Entry</option><option value="mid">Mid</option><option value="senior">Senior</option>
          </select>
          <select value={filters.sort} onChange={e=>setFilters({...filters, sort: e.target.value})} className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
            <option value="newest">Newest</option><option value="salary">Highest Salary</option><option value="company">Company A-Z</option>
          </select>
          <button onClick={load} className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition">Search</button>
        </div>
      </div>
      {loading ? <p className="text-gray-400 text-center py-12">Loading jobs...</p> : jobs.length === 0 ? <p className="text-gray-400 text-center py-12">No jobs match your filters</p> : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">{jobs.map(j => <JobCard key={j._id} job={j} onSave={handleSave} onApply={handleApply} />)}</div>
      )}
    </div>
  );
};
export default JobBoard;
