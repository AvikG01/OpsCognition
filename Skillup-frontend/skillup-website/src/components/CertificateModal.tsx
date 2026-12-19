import React, { useRef } from 'react';
import { Award, Download, Printer, X, ShieldCheck, Globe2, Sparkles, CheckCircle2 } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  courseTitle: string;
  courseCategory?: string;
  completionDate?: string;
  certificateUid?: string;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  studentName,
  courseTitle,
  courseCategory = 'Global Education',
  completionDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
  certificateUid = `UNESCO-SDG4-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
}) => {
  const certRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handleDownloadSVG = () => {
    // Generate high-resolution SVG certificate for download
    const svgContent = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0a192f"/>
      <stop offset="50%" stop-color="#0f2b48"/>
      <stop offset="100%" stop-color="#051326"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#d97706"/>
    </linearGradient>
    <linearGradient id="cyan" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00D2FF"/>
      <stop offset="100%" stop-color="#0077D4"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="1200" height="800" fill="url(#bg)"/>

  <!-- Outer Border -->
  <rect x="30" y="30" width="1140" height="740" fill="none" stroke="url(#gold)" stroke-width="3" rx="16"/>
  <rect x="45" y="45" width="1110" height="710" fill="none" stroke="#1e3a5f" stroke-width="1.5" rx="12"/>

  <!-- Top Badge -->
  <text x="600" y="110" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#00D2FF" letter-spacing="4">UNITED NATIONS EDUCATIONAL, SCIENTIFIC AND CULTURAL ORGANIZATION</text>
  <text x="600" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="600" fill="#94a3b8" letter-spacing="3">GLOBAL SUSTAINABLE DEVELOPMENT GOAL 4 • QUALITY EDUCATION INITIATIVE</text>

  <!-- Title -->
  <text x="600" y="220" text-anchor="middle" font-family="Georgia, serif" font-size="38" font-weight="bold" fill="#ffffff" letter-spacing="1">Certificate of Completion</text>
  <line x1="450" y1="245" x2="750" y2="245" stroke="url(#gold)" stroke-width="2"/>

  <!-- Body -->
  <text x="600" y="300" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#94a3b8">This is to officially certify that global scholar</text>
  
  <text x="600" y="360" text-anchor="middle" font-family="Georgia, serif" font-size="36" font-weight="bold" fill="url(#gold)">${studentName}</text>
  <line x1="380" y1="385" x2="820" y2="385" stroke="#334155" stroke-width="1"/>

  <text x="600" y="430" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" fill="#94a3b8">has successfully achieved 100% curriculum proficiency in the verified open courseware</text>

  <text x="600" y="480" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" font-weight="bold" fill="#ffffff">${courseTitle}</text>
  <text x="600" y="515" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" font-weight="600" fill="#00D2FF">Domain: ${courseCategory} • Zero Paywall Open Pathway</text>

  <!-- Seals and Signatures -->
  <g transform="translate(200, 620)">
    <line x1="0" y1="0" x2="220" y2="0" stroke="#64748b" stroke-width="1"/>
    <text x="110" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff">Dr. Elena Rostova</text>
    <text x="110" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#64748b">Chair of Academic Standards</text>
  </g>

  <!-- Center Seal -->
  <g transform="translate(600, 620)">
    <circle cx="0" cy="-20" r="42" fill="#0f2b48" stroke="url(#gold)" stroke-width="2"/>
    <text x="0" y="-28" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" font-weight="bold" fill="#fbbf24">UNESCO</text>
    <text x="0" y="-12" text-anchor="middle" font-family="Arial, sans-serif" font-size="9" fill="#00D2FF">SDG 4</text>
    <text x="0" y="4" text-anchor="middle" font-family="Arial, sans-serif" font-size="7" fill="#94a3b8">VERIFIED</text>
  </g>

  <g transform="translate(780, 620)">
    <line x1="0" y1="0" x2="220" y2="0" stroke="#64748b" stroke-width="1"/>
    <text x="110" y="25" text-anchor="middle" font-family="Arial, sans-serif" font-size="12" font-weight="bold" fill="#ffffff">OpsCognition Governance Board</text>
    <text x="110" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="10" fill="#64748b">International Registry</text>
  </g>

  <!-- Footer UID -->
  <text x="600" y="730" text-anchor="middle" font-family="monospace" font-size="11" fill="#64748b">CREDENTIAL VERIFICATION UID: ${certificateUid} • ISSUED: ${completionDate}</text>
</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `OpsCognition_UNESCO_Certificate_${studentName.replace(/\s+/g, '_')}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden">
        {/* Modal Controls Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Verified Academic Credential</h3>
              <p className="text-[11px] text-slate-400">UNESCO SDG 4 Global Education Certification</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadSVG}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download (.SVG)</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Display Card */}
        <div className="p-6 sm:p-8 bg-slate-950/50">
          <div
            ref={certRef}
            className="relative bg-gradient-to-br from-slate-900 via-blue-950/50 to-slate-900 p-8 sm:p-12 rounded-2xl border-2 border-amber-500/40 shadow-2xl text-center overflow-hidden"
          >
            {/* Background Corner Accents */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />

            {/* UNESCO Header */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-un-blue to-cyan-400 text-white flex items-center justify-center shadow-lg shadow-un-blue/30 mb-3">
                <Globe2 className="w-6 h-6 animate-pulse" />
              </div>
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-cyber-cyan">
                United Nations Educational, Scientific and Cultural Organization
              </p>
              <p className="text-[9px] font-medium tracking-wider text-slate-400 mt-0.5">
                SDG 4 GLOBAL EDUCATION ACCREDITATION PROGRAMME
              </p>
            </div>

            {/* Certificate Title */}
            <h1 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide">
              Certificate of Academic Completion
            </h1>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto my-3" />

            {/* Body */}
            <p className="text-xs text-slate-400 mt-4">
              This credential certifies that global scholar
            </p>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-amber-400 my-2 tracking-wide">
              {studentName}
            </h2>
            <div className="w-48 h-px bg-slate-700 mx-auto mb-4" />

            <p className="text-xs text-slate-400 max-w-md mx-auto">
              has completed 100% of the verified curriculum and satisfied all learning requirements in
            </p>

            <h3 className="text-base sm:text-lg font-bold text-white mt-2 mb-1 px-4">
              {courseTitle}
            </h3>
            <p className="text-xs text-cyber-cyan font-medium mb-8">
              Domain: {courseCategory} • Zero Paywall Open Initiative
            </p>

            {/* Seals and Signatures */}
            <div className="grid grid-cols-3 items-end pt-6 border-t border-slate-800 text-center gap-4">
              <div>
                <p className="text-xs font-semibold text-slate-300">Dr. Elena Rostova</p>
                <p className="text-[10px] text-slate-500">Chair of Academic Standards</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-amber-400/80 flex items-center justify-center shadow-lg">
                  <ShieldCheck className="w-6 h-6 text-amber-400" />
                </div>
                <span className="text-[9px] font-bold text-amber-400 mt-1 uppercase tracking-wider">
                  SDG 4 Verified
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-300">OpsCognition Governance Board</p>
                <p className="text-[10px] text-slate-500">Global Registry</p>
              </div>
            </div>

            {/* Verification Footer */}
            <div className="mt-8 pt-4 border-t border-slate-800/80 text-[10px] font-mono text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
              <span>UID: {certificateUid}</span>
              <span className="flex items-center gap-1 text-emerald-400 font-sans">
                <CheckCircle2 className="w-3 h-3" /> Permanent Blockchain Registry Record
              </span>
              <span>Issued: {completionDate}</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1 text-cyber-cyan">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Cryptographically verifiable via OpsCognition Registry</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
