import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Layout, Menu, X, User, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <Layout className="h-6 w-6 text-brand-600" />
          <span className="font-bold text-brand-600 tracking-tight">TaskFlow</span>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition">
            Dashboard
          </Link>
          <Link to="/projects" className="text-sm font-medium text-slate-600 hover:text-brand-600 transition">
            Projects
          </Link>
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="hidden md:block">
                <p className="text-sm font-medium text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500">{user.email}</p>
              </div>
              <button
                onClick={logout}
                className="btn btn-outline text-xs px-3 py-1.5"
              >
                <LogOut className="w-3 h-3 mr-1" /> Sign out
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline text-xs px-3 py-1.5">
                Sign in
              </Link>
              <Link to="/register" className="btn btn-primary text-xs px-3 py-1.5">
                Get started
              </Link>
            </>
          )}
          <button
            className="md:hidden p-2 text-slate-500 hover:text-slate-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-slate-200">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-md"
            >
              Dashboard
            </Link>
            <Link
              to="/projects"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-md"
            >
              Projects
            </Link>
            <button
              onClick={logout}
              className="block w-full text-left px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-brand-600 rounded-md"
            >
              Sign out
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}