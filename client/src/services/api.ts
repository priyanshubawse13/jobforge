import axios from "axios";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const api = axios.create({ baseURL: API, headers: { "Content-Type": "application/json" } });

api.interceptors.request.use((c) => {
  try { const t = window.sessionStorage?.getItem("jf_token"); if (t) c.headers.Authorization = `Bearer ${t}`; } catch {}
  return c;
});

export const loginUser = (email: string, password: string) => api.post("/auth/login", { email, password });
export const registerUser = (email: string, password: string, name: string) => api.post("/auth/register", { email, password, name });
export const fetchJobs = (params?: Record<string, string>) => api.get("/jobs", { params });
export const fetchJob = (id: string) => api.get(`/jobs/${id}`);
export const fetchApplications = (status?: string) => api.get("/applications", { params: status ? { status } : {} });
export const createApplication = (jobId: string, notes?: string, status?: string) => api.post("/applications", { jobId, notes, status });
export const updateApplication = (id: string, data: Record<string, any>) => api.put(`/applications/${id}`, data);
export const deleteApplication = (id: string) => api.delete(`/applications/${id}`);
export const fetchProfile = () => api.get("/profile");
export const updateProfile = (data: Record<string, any>) => api.put("/profile", data);
export const tailorResume = (jobId: string) => api.post("/resume/tailor", { jobId });
export const generatePDF = (jobContext?: any) => api.post("/resume/generate-pdf", { jobContext }, { responseType: "blob" });
export const fetchAnalytics = () => api.get("/analytics");
export const autoApplyPreview = () => api.get("/auto-apply/preview");
export const autoApplyRun = () => api.post("/auto-apply/run");
export default api;
