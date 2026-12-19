import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ChevronRight, Globe, ShieldCheck, Sparkles, RefreshCw } from 'lucide-react';

const Header: React.FC = () => {
  const location = useLocation();

  const getBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(segment => segment);
    const breadcrumbs = [{ name: 'Governance', href: '/dashboard' }];

    if (pathSegments.length > 1) {
      const currentPage = pathSegments[pathSegments.length - 1];
      const capitalizedPage = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
      breadcrumbs.push({ name: capitalizedPage, href: location.pathname });
    }

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="glass-header-dark border-b border-slate-800/80">
      {/* Top UNESCO Status Banner */}
      <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-brand-950 border-b border-slate-800/60 px-6 py-2">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-2.5 text-slate-300">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span className="font-semibold text-white tracking-wide">UNESCO SDG 4 INITIATIVE</span>
            <span className="text-slate-500 hidden md:inline">• Global Education Network Governance System</span>
          </div>
          
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-3 h-3" /> Zero Paywalls Verified
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-400 font-mono">
              <Sparkles className="w-3 h-3 text-cyan-400" /> PostgreSQL Neon Active
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Breadcrumbs */}
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              {breadcrumbs.map((breadcrumb, index) => (
                <li key={breadcrumb.href} className="flex items-center">
                  {index > 0 && (
                    <ChevronRight className="h-4 w-4 text-slate-600 mx-1.5" />
                  )}
                  <Link
                    to={breadcrumb.href}
                    className={`text-sm font-semibold transition-colors ${
                      index === breadcrumbs.length - 1
                        ? 'text-cyan-400'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {breadcrumb.name}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          {/* Quick Action Badges */}
          <div className="flex items-center space-x-3">
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary !py-1.5 !px-3 text-xs"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" /> View Public Site (:5173)
            </a>
            <button 
              onClick={() => window.location.reload()}
              className="btn btn-primary !py-1.5 !px-3 text-xs"
              title="Refresh telemetry"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh Data
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
