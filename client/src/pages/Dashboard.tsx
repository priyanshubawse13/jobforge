import React, { useState, useEffect } from "react";
import { fetchAnalytics } from "../services/api";
import { Analytics } from "../types";

const StatCard: React.FC<{label:string;value:string|number;sub?:string;color?:string}> = ({label,value,sub,color="text-brand-600"}) => (
  <div className="bg-white rounded-xl border border-gray-200 p-5">
    <p className="text-sm text-gray-500 font-medium">{label}</p>
    <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
  </div>
);

const Dashboard: React.FC = () => {
  const [data, setData] = useState<Analytics|null>(null);
  useEffect(() => { fetchAnalytics().then(r => setData(r.data)).catch(() => {}); }, []);

  const pipeline = data?.pipeline || {};
  const stages = [
    {key:"saved",label:"Saved",color:"bg-gray-100 text-gray-700"},
    {key:"applied",label:"Applied",color:"bg-blue-50 text-blue-700"},
    {key:"screening",label:"Screening",color:"bg-yellow-50 text-yellow-700"},
    {key:"interview",label:"Interview",color:"bg-purple-50 text-purple-700"},
    {key:"offer",label:"Offer",color:"bg-green-50 text-green-700"},
    {key:"rejected",label:"Rejected",color:"bg-red-50 text-red-700"},
  ];

  return (
    <div className="max-w-5xl">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Applications" value={data?.totalApplications || 0} />
        <StatCard label="Response Rate" value={`${data?.responseRate || 0}%`} color="text-green-600" />
        <StatCard label="Active" value={(pipeline.applied||0)+(pipeline.screening||0)+(pipeline.interview||0)} color="text-blue-600" sub="Applied + Screening + Interview" />
        <StatCard label="Offers" value={pipeline.offer || 0} color="text-emerald-600" />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Pipeline Overview</h2>
        <div className="flex gap-3">
          {stages.map(s => (
            <div key={s.key} className={`flex-1 rounded-xl p-4 text-center ${s.color}`}>
              <div className="text-2xl font-bold">{pipeline[s.key]||0}</div>
              <div className="text-xs font-medium mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {data?.recentApplications && data.recentApplications.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {data.recentApplications.slice(0,8).map(a => (
              <div key={a._id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">{a.jobId?.title}</p>
                  <p className="text-xs text-gray-500">{a.jobId?.company} · {a.jobId?.location}</p>
                </div>
                <div className="flex items-center gap-2">
                  {a.autoApplied && <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">Auto</span>}
                  <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full capitalize">{a.status.replace("_"," ")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default Dashboard;
