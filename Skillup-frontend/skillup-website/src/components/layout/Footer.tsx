import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Award, ShieldCheck, Heart, Sparkles, BookOpen, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-200/80 bg-white/70 backdrop-blur-md relative overflow-hidden">
      {/* Decorative ambient gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-brand-500/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand & UNESCO Mission */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-700 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold bg-gradient-to-r from-brand-900 to-cyan-600 bg-clip-text text-transparent">
                  OpsCognition
                </span>
                <span className="text-[10px] font-semibold text-brand-600 uppercase tracking-widest">
                  GLOBAL INITIATIVE
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">
              Democratizing verified knowledge and universal skill accreditation across 190+ nations in formal alignment with the United Nations Sustainable Development Goals.
            </p>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-xs font-semibold text-brand-700">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-500" /> UN SDG 4 Aligned
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                <Award className="w-3.5 h-3.5 text-emerald-500" /> Verifiable Certs
              </span>
            </div>
          </div>

          {/* Academic Pathways */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-brand-500" /> Learning Pathways
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/courses" className="hover:text-brand-600 transition-colors">
                  All Certified Courses
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Programming" className="hover:text-brand-600 transition-colors">
                  Software & Cloud Systems
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Data%20Science" className="hover:text-brand-600 transition-colors">
                  Data Science & AI Ethics
                </Link>
              </li>
              <li>
                <Link to="/courses?category=Database" className="hover:text-brand-600 transition-colors">
                  Open Data Architectures
                </Link>
              </li>
            </ul>
          </div>

          {/* Universal Governance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-500" /> Platform Governance
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a 
                  href="http://localhost:5174" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-brand-600 transition-colors flex items-center gap-1"
                >
                  OpsCognition Governance Console <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </li>
              <li>
                <Link to="/profile" className="hover:text-brand-600 transition-colors">
                  Scholar Identity & Badges
                </Link>
              </li>
              <li>
                <span className="text-slate-400 cursor-not-allowed">
                  Global Credential Registry (v2.0)
                </span>
              </li>
              <li>
                <span className="text-slate-400 cursor-not-allowed">
                  Cross-Border Credit Transfer
                </span>
              </li>
            </ul>
          </div>

          {/* Social Service Mission & SDG Commitments */}
          <div className="bg-gradient-to-br from-brand-50/70 to-cyan-50/40 p-5 rounded-2xl border border-brand-100 space-y-3">
            <div className="flex items-center gap-2 text-brand-800 font-bold text-sm">
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              Social Service Commitment
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              OpsCognition is dedicated to eliminating educational divides. Zero paywalls on foundational curricula, guaranteed open learning for underserved communities globally.
            </p>
            <div className="text-[11px] text-brand-700 font-semibold pt-1">
              SDG 4 (Quality Education) &bull; SDG 10 (Reduced Inequalities)
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="mt-12 pt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} OpsCognition — An Open-Source Educational Architecture. Built with Spring Boot &amp; React.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Universal Access Policy</span>
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Open Science Charter</span>
            <span className="hover:text-brand-600 transition-colors cursor-pointer">Security &amp; Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
