import React from 'react';
import { useAppSelector } from '../store/hooks';
import { ShieldCheck, ExternalLink, Globe2, Server, Database, ArrowRight } from 'lucide-react';

const AdminGateway: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);

  const token = localStorage.getItem('token');

  const handleLaunchConsole = () => {
    if (token) {
      window.location.href = `http://localhost:5174/dashboard?token=${encodeURIComponent(token)}`;
    } else {
      window.location.href = 'http://localhost:5174/dashboard';
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      <div className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-red-950/40 py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-xs font-semibold text-red-400 tracking-wide uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            Clearance Level 3 • Governance Officer
          </div>
          <h1 className="text-3xl font-extrabold text-white">Administrative Command Center</h1>
          <p className="text-sm text-slate-400 mt-1">
            Welcome, Officer <span className="text-white font-semibold">{user?.name}</span>. You possess system-wide governance authority under the UNESCO SDG 4 policy framework.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
        <div className="glass-card-dark p-8 rounded-2xl border border-slate-800 text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-un-blue to-cyan-400 flex items-center justify-center text-white mx-auto mb-4 shadow-xl shadow-un-blue/20">
            <Globe2 className="w-8 h-8 animate-pulse" />
          </div>

          <h2 className="text-xl font-bold text-white">OpsCognition Governance Console (:5174)</h2>
          <p className="text-xs text-slate-400 max-w-lg mx-auto mt-2 leading-relaxed">
            The dedicated Governance Console operates on Port 5174 for elevated security isolation, complete with Recharts platform telemetry, user moderation directory, and international policy controls.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleLaunchConsole}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-un-blue to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold text-sm shadow-xl shadow-un-blue/25 transition-all group cursor-pointer"
            >
              <span>Launch Governance Console</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href={token ? `http://localhost:5174/dashboard?token=${encodeURIComponent(token)}` : 'http://localhost:5174/dashboard'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
            >
              <span>Open in New Tab</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Security Telemetry */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
            <Server className="w-5 h-5 text-cyan-400" />
            <div>
              <p className="text-xs font-bold text-white">Backend Security Filter Active</p>
              <p className="text-[11px] text-slate-400">Spring Security Stateless JWT Authentication (:8888)</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center gap-3">
            <Database className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-xs font-bold text-white">Neon PostgreSQL Data Layer</p>
              <p className="text-[11px] text-slate-400">Role-based Access Control Enforced</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminGateway;
