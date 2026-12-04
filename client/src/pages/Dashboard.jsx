import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { LayoutDashboard, FolderKanban, CheckCircle, Clock, AlertCircle, Plus } from 'lucide-react';

const statItems = [
  { label: 'Total Projects', value: '--', icon: FolderKanban, color: 'text-brand-600', bg: 'bg-brand-50' },
  { label: 'Total Tasks', value: '--', icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
  { label: 'In Progress', value: '--', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { label: 'Completed', value: '--', icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.projects || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = () => {
    const name = window.prompt('Project name:');
    if (!name) return;
    api.post('/projects', { name })
      .then(() => loadProjects())
      .catch((err) => alert(err.response?.data?.error || 'Failed to create project'));
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-500">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back, {user?.name}</p>
        </div>
        <button
          onClick={handleCreateProject}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems.map((stat) => (
          <div key={stat.label} className={`card ${stat.bg}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-500">{stat.label}</span>
              <stat.icon className="w-5 h-5 ${stat.color}" />
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Recent Projects</h2>
          <Link to="/projects" className="text-sm text-brand-600 hover:underline font-medium">View all</Link>
        </div>
        {projects.length === 0 ? (
          <div className="text-center py-10">
            <FolderKanban className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No projects yet. Create your first project to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.slice(0, 6).map((project) => (
              <Link
                key={project.id}
                to={`/board/${project.id}`}
                className="group card p-4 hover:border-brand-300 transition"
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
                <h3 className="font-semibold text-slate-900 mt-2 mb-1 truncate">{project.name}</h3>
                <p className="text-xs text-slate-500">{project.task_count || 0} tasks</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}