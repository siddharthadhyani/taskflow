import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, FolderKanban, Plus, LogOut as LogOutIcon } from 'lucide-react';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { projectId } = useParams();

  const handleNewProject = () => {
    const name = window.prompt('Project name:');
    if (!name) return;
    navigate('/projects');
  };

  return (
    <aside className="hidden lg:flex lg:w-64 flex-col border-r border-slate-200 bg-white">
      <div className="p-5">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-brand-100 flex items-center justify-center">
            <span className="text-brand-600 font-bold text-xs">T</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-brand-600">TaskFlow</span>
        </div>

        <nav className="space-y-1">
          <Link
            to="/"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
              window.location.pathname === '/'
                ? 'bg-brand-50 text-brand-600'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link
            to="/projects"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
              window.location.pathname === '/projects'
                ? 'bg-brand-50 text-brand-600'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <FolderKanban className="w-4 h-4" />
            Projects
          </Link>
        </nav>
      </div>

      <div className="mt-auto p-4 border-t border-slate-200">
        <button
          onClick={handleNewProject}
          className="w-full btn btn-outline text-xs px-3 py-2 mb-2"
        >
          <Plus className="w-3 h-3 mr-2" /> New Project
        </button>
        <button
          onClick={logout}
          className="w-full btn btn-danger text-xs px-3 py-2"
        >
          <LogOutIcon className="w-3 h-3 mr-2" /> Sign out
        </button>
        <p className="text-xs text-slate-500 mt-3 text-center">{user?.email}</p>
      </div>
    </aside>
  );
}