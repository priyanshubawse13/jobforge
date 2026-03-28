import React, { useState } from "react";
import { loginUser, registerUser } from "../services/api";

const Login: React.FC<{ onLogin: (t: string) => void }> = ({ onLogin }) => {
  const [isReg, setIsReg] = useState(false);
  const [email, setEmail] = useState(""); const [pass, setPass] = useState(""); const [name, setName] = useState("");
  const [error, setError] = useState(""); const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const r = isReg ? await registerUser(email, pass, name) : await loginUser(email, pass);
      onLogin(r.data.token);
    } catch (err: any) { setError(err.response?.data?.error || "Something went wrong"); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex">
      <div className="hidden lg:flex lg:w-1/2 bg-brand-600 items-center justify-center p-16">
        <div className="max-w-md text-white">
          <div className="text-5xl mb-6">🔥</div>
          <h1 className="text-4xl font-bold mb-4 leading-tight">Your job search,<br/>simplified.</h1>
          <p className="text-brand-100 text-lg leading-relaxed">Built for international students. Find visa-sponsoring companies, auto-apply to matching roles, and track every application in one place.</p>
          <div className="mt-8 flex gap-4">
            <div className="bg-brand-500/50 rounded-lg px-4 py-3"><div className="text-2xl font-bold">20+</div><div className="text-brand-200 text-sm">Job listings</div></div>
            <div className="bg-brand-500/50 rounded-lg px-4 py-3"><div className="text-2xl font-bold">H-1B</div><div className="text-brand-200 text-sm">Sponsor filter</div></div>
            <div className="bg-brand-500/50 rounded-lg px-4 py-3"><div className="text-2xl font-bold">⚡</div><div className="text-brand-200 text-sm">Auto apply</div></div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8 lg:hidden"><span className="text-3xl">🔥</span><h1 className="text-2xl font-bold text-gray-900 mt-2">JobForge</h1></div>
          <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-1">{isReg ? "Create your account" : "Welcome back"}</h2>
            <p className="text-sm text-gray-500 mb-6">{isReg ? "Start your job search journey" : "Sign in to continue"}</p>
            {error && <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg mb-4 text-sm">{error}</div>}
            <form onSubmit={submit} className="space-y-4">
              {isReg && <div><label className="text-sm font-medium text-gray-700">Full Name</label><input type="text" value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" required/></div>}
              <div><label className="text-sm font-medium text-gray-700">Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" required/></div>
              <div><label className="text-sm font-medium text-gray-700">Password</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} className="mt-1 w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent" required minLength={6}/></div>
              <button type="submit" disabled={loading} className="w-full py-2.5 bg-brand-600 hover:bg-brand-700 text-white rounded-lg font-semibold transition disabled:opacity-50">{loading ? "..." : isReg ? "Create Account" : "Sign In"}</button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-4">{isReg ? "Already have an account?" : "New here?"} <button onClick={()=>setIsReg(!isReg)} className="text-brand-600 font-medium hover:underline">{isReg ? "Sign In" : "Create Account"}</button></p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Login;
