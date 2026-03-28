import React from "react";

const Navbar: React.FC<{ onLogout: () => void }> = ({ onLogout }) => (
  <header className="bg-white border-b border-gray-200 h-14 flex items-center justify-between px-6 sticky top-0 z-50">
    <div className="flex items-center gap-2">
      <span className="text-xl">🔥</span>
      <span className="text-lg font-bold text-gray-900 tracking-tight">JobForge</span>
      <span className="text-[10px] bg-brand-100 text-brand-700 px-1.5 py-0.5 rounded-full font-medium ml-1">F-1 Friendly</span>
    </div>
    <button onClick={onLogout} className="text-sm text-gray-500 hover:text-gray-800 transition">Sign out</button>
  </header>
);

export default Navbar;
