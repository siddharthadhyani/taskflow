import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { FolderKanban, Trash2, Edit3, Plus } from 'lucide-react';

export default function Projects() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await api.get('/projects');
      setProjects(res.data.projects || []);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await api.post('/projects', { name: newName });
      setNewName('');
      loadProjects();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create project');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      loadProjects();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete project');
    }
  };

  const colors = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

  if (loading) {
    return <div className="flex h-64 items-center justify-center text-slate-500">Loading projects...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
        <Link to="/board/new" className="btn btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> New Project
        </Link>
      </div>

      <form onSubmit={handleCreate} className="card p-4 space-y-3">
        <div className="flex gap-3">
          <input
            type="text"
            className="input flex-1"
            placeholder="Project name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit" className="btn btn-primary px-4">
            Create
          </button>
        </div>
        <p className="text-xs text-slate-400">Organize your work into projects with their own Kanban boards.</p>
      </form>

      <div className="card">
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <FolderKanban className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="font-semibold text-slate-900">No projects yet</h3>
            <p className="text-slate-500 text-sm mt-1">Create your first project above to start organizing tasks.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {projects.map((project) => (
              <div key={project.id} className="p-4 flex items-center justify-between group hover:bg-slate-50 transition">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: project.color }} />
                  <div>
                    <Link
                      to={`/board/${project.id}`}
                      className="font-semibold text-slate-900 hover:text-brand-600 truncate block max-w-xs"
                    >
                      {project.name}
                    </Link>
                    <p className="text-xs text-slate-500">{project.task_count || 0} tasks</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={(e) => { e.stopPropagation(); }}
                    className="p-1.5 text-slate-400 hover:text-brand-600"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(project.id); }}
                    className="p-1.5 text-slate-400 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}