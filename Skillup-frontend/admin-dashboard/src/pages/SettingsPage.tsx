import React, { useState } from 'react';
import { 
  Server, 
  Database, 
  Save, 
  ShieldCheck, 
  Globe2, 
  CheckCircle2,
  HardDrive
} from 'lucide-react';

const GeneralSettings: React.FC = () => {
  const [settings, setSettings] = useState({
    platformTitle: 'OpsCognition Global Learning Initiative',
    mandate: 'United Nations Sustainable Development Goal 4: Quality & Inclusive Education',
    headquarters: 'Geneva / UNESCO Liaison Desk',
    complianceMode: true,
    zeroPaywallEnforced: true,
    openTelemetry: true
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {saved && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Platform governance policies updated successfully.</span>
        </div>
      )}

      <div>
        <h3 className="text-base font-bold text-white">Global Platform Governance</h3>
        <p className="text-xs text-slate-400 mt-1">Configure foundational operational mandates and international standards.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Platform Title
          </label>
          <input
            type="text"
            value={settings.platformTitle}
            onChange={(e) => setSettings({ ...settings, platformTitle: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Administrative Liaison Desk
          </label>
          <input
            type="text"
            value={settings.headquarters}
            onChange={(e) => setSettings({ ...settings, headquarters: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
            Operational Mandate & SDG 4 Alignment
          </label>
          <input
            type="text"
            value={settings.mandate}
            onChange={(e) => setSettings({ ...settings, mandate: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
          />
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.zeroPaywallEnforced}
            onChange={(e) => setSettings({ ...settings, zeroPaywallEnforced: e.target.checked })}
            className="w-4 h-4 rounded text-un-blue bg-slate-800 border-slate-700 focus:ring-un-blue"
          />
          <div>
            <p className="text-xs font-bold text-white">Strict Zero-Paywall Protocol (SDG 10)</p>
            <p className="text-[11px] text-slate-400">Guarantees all published course modules are 100% accessible to every global scholar.</p>
          </div>
        </label>

        <label className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-800/50 border border-slate-700/60 cursor-pointer">
          <input
            type="checkbox"
            checked={settings.openTelemetry}
            onChange={(e) => setSettings({ ...settings, openTelemetry: e.target.checked })}
            className="w-4 h-4 rounded text-un-blue bg-slate-800 border-slate-700 focus:ring-un-blue"
          />
          <div>
            <p className="text-xs font-bold text-white">Public Learning Impact Telemetry</p>
            <p className="text-[11px] text-slate-400">Publishes anonymized completion metrics to international open science registries.</p>
          </div>
        </label>
      </div>

      <div className="flex justify-end pt-4 border-t border-slate-800">
        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs font-semibold shadow-md shadow-un-blue/20 transition-all"
        >
          <Save className="w-4 h-4" />
          Save Governance Policies
        </button>
      </div>
    </div>
  );
};

const SystemStatus: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-base font-bold text-white">Infrastructure Status & Topology</h3>
        <p className="text-xs text-slate-400 mt-1">Real-time status of backend microservices, database, and telemetry pipelines.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Server className="w-4 h-4 text-cyan-400" />
              Spring Boot Core API
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
              PORT 8888 ONLINE
            </span>
          </div>
          <p className="text-xs text-slate-400">Spring Boot 3.5.4 • Java 21 LTS runtime listening on port 8888.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              PostgreSQL Neon Database
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
              CONNECTED
            </span>
          </div>
          <p className="text-xs text-slate-400">Serverless Neon cloud cluster • Auto-scaling active.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-un-blue" />
              Public Web Application
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
              PORT 5173 ONLINE
            </span>
          </div>
          <p className="text-xs text-slate-400">React 19 • Vite • Tailwind CSS • Redux Toolkit.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-800/40 border border-slate-700/60">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-white flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-purple-400" />
              Governance Console
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
              PORT 5174 ACTIVE
            </span>
          </div>
          <p className="text-xs text-slate-400">Full administrative role clearance and moderation suite.</p>
        </div>
      </div>
    </div>
  );
};

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'infrastructure'>('general');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">System Governance & Settings</h1>
        <p className="text-slate-400 text-xs sm:text-sm mt-1">
          Configure international standards compliance, UNESCO liaison policies, and telemetry parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button
            onClick={() => setActiveTab('general')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
              activeTab === 'general'
                ? 'bg-un-blue/20 text-cyan-400 border border-un-blue/40 shadow-sm'
                : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Governance Policies
          </button>

          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all text-left ${
              activeTab === 'infrastructure'
                ? 'bg-un-blue/20 text-cyan-400 border border-un-blue/40 shadow-sm'
                : 'bg-slate-900/60 text-slate-400 hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <Server className="w-4 h-4" />
            Infrastructure Status
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3 bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl">
          {activeTab === 'general' ? <GeneralSettings /> : <SystemStatus />}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
