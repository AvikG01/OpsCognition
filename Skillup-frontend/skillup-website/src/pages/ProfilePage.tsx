import React, { useState } from 'react';
import { useAppSelector } from '../store/hooks';
import {
  Globe2,
  ShieldCheck,
  Award,
  Edit,
  Save,
  CheckCircle2
} from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: user?.bio || 'Committed global scholar participating in the UNESCO SDG 4 education network.',
    location: 'Geneva / Online',
    organization: 'OpsCognition Learning Collective'
  });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const roleLabel = user?.role === 'INSTRUCTOR' ? 'Global Faculty Member' : user?.role === 'ADMIN' ? 'Platform Governance Officer' : 'Verified Global Scholar';

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 pb-20">
      {/* Header */}
      <div className="border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950/40 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-un-blue/15 border border-un-blue/30 text-xs font-semibold text-un-blue tracking-wide uppercase mb-3">
            <Globe2 className="w-3.5 h-3.5 text-cyber-cyan" />
            UNESCO Academic Credentials
          </div>
          <h1 className="text-3xl font-extrabold text-white">Scholar Digital Passport</h1>
          <p className="text-sm text-slate-400 mt-1">
            Manage your global identity, verified competency certificates, and academic profile.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {savedSuccess && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Profile metadata updated successfully.</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Identity Card */}
          <div className="lg:col-span-1">
            <div className="glass-card-dark p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-un-blue to-cyber-cyan flex items-center justify-center text-3xl font-extrabold text-white mx-auto mb-4 shadow-xl shadow-un-blue/20 border-2 border-slate-700">
                {user?.name ? user.name[0].toUpperCase() : 'U'}
              </div>

              <h2 className="text-xl font-bold text-white">{formData.name || 'Scholar'}</h2>
              <p className="text-xs text-slate-400 mt-0.5">{formData.email}</p>

              <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-un-blue/15 border border-un-blue/30 text-xs font-semibold text-cyber-cyan">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                {roleLabel}
              </div>

              <div className="mt-6 pt-6 border-t border-slate-800 grid grid-cols-2 gap-4 text-center">
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60">
                  <p className="text-xl font-extrabold text-cyber-cyan">SDG 4</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Compliant</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-800/40 border border-slate-700/60">
                  <p className="text-xl font-extrabold text-emerald-400">100%</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Open Access</p>
                </div>
              </div>
            </div>
          </div>

          {/* Details & Settings */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card-dark p-6 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Identity Details</h3>
                  <p className="text-xs text-slate-400">Information presented on issued course completion credentials.</p>
                </div>

                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-un-blue hover:bg-blue-600 text-white text-xs font-semibold transition-all shadow-sm"
                    >
                      <Save className="w-3.5 h-3.5" />
                      Save
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Full Academic Name
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
                      />
                    ) : (
                      <p className="text-sm font-semibold text-white">{formData.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Registered Email
                    </label>
                    <p className="text-sm font-medium text-slate-300 py-2">{formData.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Regional Affiliation
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
                      />
                    ) : (
                      <p className="text-sm font-semibold text-white">{formData.location}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Participating Organization
                    </label>
                    {isEditing ? (
                      <input
                        type="text"
                        name="organization"
                        value={formData.organization}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue"
                      />
                    ) : (
                      <p className="text-sm font-semibold text-white">{formData.organization}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                    Bio & Focus Area
                  </label>
                  {isEditing ? (
                    <textarea
                      rows={3}
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-un-blue resize-none"
                    />
                  ) : (
                    <p className="text-sm text-slate-300 leading-relaxed">{formData.bio}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Academic Credential Issuance Status */}
            <div className="glass-card-dark p-6 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2 mb-3">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">Cryptographic Certificate Verification</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Certificates earned across all OpsCognition courses include a permanent digital signature aligned with UNESCO open-source educational validation guidelines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
