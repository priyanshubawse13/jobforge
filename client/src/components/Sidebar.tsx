import React from "react";
import { Link, useLocation } from "react-router-dom";

const NAV = [
  { to: "/", label: "Dashboard", icon: "📊" },
  { to: "/jobs", label: "Jobs", icon: "💼" },
  { to: "/tracker", label: "Tracker", icon: "📋" },
  { to: "/resume", label: "Resume", icon: "📄" },
  { to: "/visa", label: "Visa Status", icon: "🛂" },
  { to: "/auto-apply", label: "Auto Apply", icon: "⚡" },
  { to: "/profile", label: "Profile", icon: "👤" },
];

const Sidebar: React.FC = () => {
  const loc = useLocation();
  return (
    <aside className="w-56 bg-white border-r border-gray-200 min-h-[calc(100vh-56px)] fixed top-14 left-0 py-4">
      <nav className="space-y-0.5 px-3">
        {NAV.map(n => (
          <Link key={n.to} to={n.to} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${loc.pathname === n.to ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
            <span className="text-base">{n.icon}</span>{n.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
