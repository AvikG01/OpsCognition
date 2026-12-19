import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Globe,
  Users,
  BookOpen,
  Settings,
  TrendingUp,
  LogOut,
  ShieldCheck,
  ExternalLink,
  Award
} from 'lucide-react';
import { useAuth } from '../hooks/useAuthContext';

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navigation: NavigationItem[] = [
  { name: 'Governance Overview', href: '/dashboard', icon: TrendingUp },
  { name: 'User Management', href: '/dashboard/users', icon: Users },
  { name: 'Course Moderation', href: '/dashboard/courses', icon: BookOpen },
  { name: 'Impact Analytics', href: '/dashboard/analytics', icon: Award },
  { name: 'System Settings', href: '/dashboard/settings', icon: Settings },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActivePath = (path: string) => {
    if (path === '/dashboard') {
      return location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="flex flex-col w-64 bg-slate-950/95 backdrop-blur-xl border-r border-slate-800/80 h-screen sticky top-0">
      {/* Brand & Logo */}
      <div className="flex items-center px-5 h-20 bg-slate-900/60 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/25">
            <Globe className="w-5 h-5 text-white animate-spin-slow" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
              OpsCognition
              <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded bg-brand-500/20 text-cyan-400 border border-brand-500/30">
                GOV
              </span>
            </span>
            <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
              UNESCO Social Service
            </span>
          </div>
        </div>
      </div>

      {/* Live System Health Badge */}
      <div className="px-4 py-3 border-b border-slate-800/60 bg-slate-900/30">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Spring Boot API: Online
          </span>
          <span className="text-[11px] font-mono text-cyan-400">:8888</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
        <div className="mb-4">
          <h3 className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            Governance Console
          </h3>
          {navigation.map((item) => {
            const isActive = isActivePath(item.href);
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={`flex items-center px-3.5 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-brand-600 to-cyan-600 text-white shadow-md shadow-brand-600/30 font-semibold' 
                    : 'text-slate-400 hover:bg-slate-900/80 hover:text-slate-100'
                }`}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.name}
              </NavLink>
            );
          })}
        </div>

        {/* External Access Links */}
        <div className="pt-4 border-t border-slate-800/60">
          <h3 className="px-3 text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
            Public Platforms
          </h3>
          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-3.5 py-2 text-xs font-medium text-slate-400 hover:text-cyan-300 hover:bg-slate-900/80 rounded-xl transition-colors"
          >
            <span className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-brand-400" /> Public Learning Gateway
            </span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </a>
        </div>
      </nav>

      {/* Admin User Profile */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-900/40">
        <div className="flex items-center space-x-3 mb-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-700 to-brand-500 flex items-center justify-center text-white font-bold text-sm shadow-xs border border-white/10">
            {user?.name?.charAt(0) || 'A'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">
              {user?.name || 'UNESCO Officer'}
            </p>
            <p className="text-[11px] text-cyan-400 font-medium truncate flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 inline" /> {user?.role || 'Administrator'}
            </p>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all duration-200"
        >
          <LogOut className="h-3.5 w-3.5" />
          Disconnect Console
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
