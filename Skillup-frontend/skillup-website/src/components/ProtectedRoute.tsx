import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { Lock } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ('STUDENT' | 'INSTRUCTOR' | 'ADMIN')[];
  requireAuth?: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles = [], 
  requireAuth = true 
}) => {
  const { user, isAuthenticated, loading } = useAppSelector(state => state.auth);
  const location = useLocation();

  // Futuristic Security Clearance Loader
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800 text-center max-w-sm w-full shadow-2xl backdrop-blur-md">
          <div className="w-14 h-14 rounded-2xl bg-un-blue/15 border border-un-blue/30 text-cyan-400 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-white mb-1">Verifying Credentials</h3>
          <p className="text-xs text-slate-400">Validating JWT session with Spring Security backend...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if unauthenticated
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Verify Role Clearance
  if (allowedRoles.length > 0 && user && !allowedRoles.includes(user.role)) {
    console.warn(`Access denied to path: User role '${user.role}' lacks clearance.`);
    switch (user.role) {
      case 'STUDENT':
        return <Navigate to="/student/dashboard" replace />;
      case 'INSTRUCTOR':
        return <Navigate to="/instructor/dashboard" replace />;
      case 'ADMIN':
        return <Navigate to="/admin/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
};

export default ProtectedRoute;
