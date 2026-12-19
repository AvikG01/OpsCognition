import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import { 
  Globe, 
  BookOpen, 
  LayoutDashboard, 
  BarChart3, 
  Sparkles, 
  Bell, 
  User as UserIcon, 
  LogOut, 
  Shield, 
  ChevronDown,
  Layers,
  Award
} from 'lucide-react';

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAppSelector(state => state.auth);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setUserMenuOpen(false);
    navigate('/');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="glass-nav">
      {/* Top UNESCO Global Banner */}
      <div className="bg-gradient-to-r from-brand-900 via-brand-800 to-brand-900 text-brand-100 text-xs py-1.5 px-4 border-b border-brand-700/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="font-semibold text-white tracking-wide">UNESCO INITIATIVE</span>
            <span className="text-brand-300 hidden sm:inline">• Advancing SDG 4: Universal Quality Education & Open Knowledge</span>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-brand-200">
            <span className="hidden md:inline flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-cyan-400 inline" /> 190+ Countries Supported
            </span>
            <a 
              href="http://localhost:5174" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-cyan-300 hover:text-white font-medium hover:underline flex items-center gap-1"
            >
              <Shield className="w-3 h-3 inline" /> Governance Console
            </a>
          </div>
        </div>
      </div>

      {/* Main Glass Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-3">
          {/* Brand Logo & Tag */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-700 via-brand-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-brand-500/25 group-hover:scale-105 group-hover:shadow-glow-sm transition-all duration-300">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center" title="UN SDG Verified">
                  <Sparkles className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-brand-900 via-brand-700 to-cyan-600 bg-clip-text text-transparent">
                    OpsCognition
                  </span>
                  <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-brand-100 text-brand-700 border border-brand-200">
                    GLOBAL
                  </span>
                </div>
                <span className="text-[10px] font-medium text-slate-500 tracking-wider uppercase">
                  UNESCO Knowledge Gateway
                </span>
              </div>
            </Link>

            {/* Navigation links */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link
                to="/courses"
                className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive('/courses')
                    ? 'bg-brand-50 text-brand-700 font-semibold'
                    : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/60'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-brand-500" /> Global Courses
                </span>
              </Link>

              {isAuthenticated && user?.role === 'STUDENT' && (
                <Link
                  to="/student/dashboard"
                  className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive('/student/dashboard')
                      ? 'bg-brand-50 text-brand-700 font-semibold'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/60'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <LayoutDashboard className="w-4 h-4 text-brand-500" /> Student Dashboard
                  </span>
                </Link>
              )}

              {isAuthenticated && user?.role === 'INSTRUCTOR' && (
                <>
                  <Link
                    to="/instructor/dashboard"
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive('/instructor/dashboard')
                        ? 'bg-brand-50 text-brand-700 font-semibold'
                        : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/60'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <LayoutDashboard className="w-4 h-4 text-brand-500" /> Educator Hub
                    </span>
                  </Link>
                  <Link
                    to="/instructor/courses"
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive('/instructor/courses')
                        ? 'bg-brand-50 text-brand-700 font-semibold'
                        : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/60'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-brand-500" /> Curriculum
                    </span>
                  </Link>
                  <Link
                    to="/instructor/analytics"
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                      isActive('/instructor/analytics')
                        ? 'bg-brand-50 text-brand-700 font-semibold'
                        : 'text-slate-600 hover:text-brand-600 hover:bg-slate-100/60'
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-brand-500" /> Analytics
                    </span>
                  </Link>
                </>
              )}
            </nav>
          </div>

          {/* Right Action Menu */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {/* Role Pill */}
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50 border border-brand-200/60 text-xs font-semibold text-brand-700">
                  <Award className="w-3.5 h-3.5 text-cyan-500" />
                  {user?.role === 'STUDENT' ? 'Scholar' : user?.role === 'INSTRUCTOR' ? 'Educator' : 'Administrator'}
                </div>

                {/* Notifications Button */}
                <button
                  className="p-2 rounded-xl text-slate-500 hover:text-brand-600 hover:bg-slate-100 transition-colors relative"
                  title="Global Notices"
                  aria-label="View notifications"
                >
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-500 ring-2 ring-white"></span>
                </button>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-slate-200 hover:border-brand-300 hover:bg-white/80 transition-all shadow-sm"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-cyan-400 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                      {user?.name ? user.name[0].toUpperCase() : 'U'}
                    </div>
                    <span className="hidden md:block text-sm font-medium text-slate-700 max-w-[120px] truncate">
                      {user?.name || 'Account'}
                    </span>
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 glass-panel py-2 shadow-xl z-50 border border-slate-200/80 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold text-slate-800 truncate">{user?.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user?.email}</p>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <UserIcon className="w-4 h-4 text-slate-400" /> Global Profile
                        </Link>
                        <Link
                          to={user?.role === 'INSTRUCTOR' ? '/instructor/dashboard' : '/student/dashboard'}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600 transition-colors"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <LayoutDashboard className="w-4 h-4 text-slate-400" /> Personal Dashboard
                        </Link>
                      </div>

                      <div className="border-t border-slate-100 pt-1">
                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left font-medium"
                        >
                          <LogOut className="w-4 h-4 text-red-500" /> Disconnect Session
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-brand-700 hover:bg-brand-50/80 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="btn-primary text-sm !py-2 !px-4"
                >
                  <Sparkles className="w-4 h-4 text-cyan-200" /> Join OpsCognition
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
