import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Menu, X, LogOut, LayoutDashboard, ShieldAlert } from 'lucide-react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const isAdminPage = location.pathname.startsWith('/admin') || location.pathname === '/login';

  return (
    <nav className="sticky top-0 z-50 w-full glass border-b border-slate-900/60 bg-slate-950/65 px-4 sm:px-6 lg:px-8 py-4">
      <div className="mx-auto max-w-7xl flex items-center justify-between">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center space-x-2 text-xl font-heading font-extrabold tracking-tight text-white">
          <span className="bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent">LeadDesk</span>
          <span className="text-slate-400">Mini</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse-slow"></span>
        </Link>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className={`text-sm font-medium transition-colors duration-200 ${
              location.pathname === '/' ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/admin"
                className={`flex items-center space-x-1.5 text-sm font-medium transition-colors duration-200 ${
                  location.pathname === '/admin' ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-1.5 text-xs font-semibold text-rose-400 hover:bg-rose-950/30 hover:border-rose-900/50 hover:text-rose-300 transition-all duration-200"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className={`flex items-center space-x-1.5 text-sm font-medium transition-colors duration-200 ${
                location.pathname === '/login' ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Admin Login</span>
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-white focus:outline-none transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 rounded-lg bg-slate-950/95 border border-slate-900/80 p-4 space-y-3">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className={`block rounded-md px-3 py-2 text-base font-medium transition-colors ${
              location.pathname === '/' ? 'bg-emerald-950/30 text-emerald-400' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
            }`}
          >
            Home
          </Link>

          {user ? (
            <>
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-2 rounded-md px-3 py-2 text-base font-medium transition-colors ${
                  location.pathname === '/admin' ? 'bg-emerald-950/30 text-emerald-400' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <LayoutDashboard className="h-5 w-5" />
                <span>Dashboard</span>
              </Link>
              <button
                onClick={() => {
                  setIsOpen(false);
                  handleLogout();
                }}
                className="flex w-full items-center space-x-2 rounded-md px-3 py-2 text-base font-medium text-rose-400 hover:bg-rose-950/30 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-2 rounded-md px-3 py-2 text-base font-medium transition-colors ${
                location.pathname === '/login' ? 'bg-emerald-950/30 text-emerald-400' : 'text-slate-300 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <ShieldAlert className="h-5 w-5" />
              <span>Admin Login</span>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
