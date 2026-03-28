import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import JobBoard from "./pages/JobBoard";
import Tracker from "./pages/Tracker";
import ResumeBuilder from "./pages/ResumeBuilder";
import VisaTracker from "./pages/VisaTracker";
import AutoApply from "./pages/AutoApply";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import { useAuth } from "./hooks/useAuth";

const App: React.FC = () => {
  const { token, login, logout } = useAuth();
  if (!token) return <Login onLogin={login} />;
  return (
    <div className="min-h-screen bg-[#fafafa]">
      <Navbar onLogout={logout} />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-6 ml-56">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<JobBoard />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/resume" element={<ResumeBuilder />} />
            <Route path="/visa" element={<VisaTracker />} />
            <Route path="/auto-apply" element={<AutoApply />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
