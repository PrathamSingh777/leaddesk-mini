import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-slate-950 text-slate-200">
        {/* Premium Spinner */}
        <div className="relative h-16 w-16">
          <div className="absolute h-full w-full rounded-full border-4 border-slate-800"></div>
          <div className="absolute h-full w-full animate-spin rounded-full border-4 border-emerald-500 border-t-transparent"></div>
        </div>
        <p className="mt-4 text-sm font-medium tracking-wide text-slate-400">Verifying session...</p>
      </div>
    );
  }

  if (!user) {
    // Redirect them to the /login page, but save the current location they were
    // trying to go to. This allows us to send them back after login.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
