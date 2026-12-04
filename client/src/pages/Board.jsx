import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { Plus, ArrowLeft, ChevronRight, MoreHorizontal, Edit2, Trash2, CheckCircle2, Clock, AlertCircle, MoveDiagonal } from 'lucide-react';

const COLUMNS = [
  { id: 'todo', title: 'To Do', color: 'text-slate-500', bg: 'bg-slate-100' },
  { id: 'in_progress', title: 'In Progress', color: 'text-amber-600', bg: 'bg-amber-100' },
  { id: 'done', title: 'Done', color: 'text-emerald-600', bg: 'bg-emerald-100' },
];

const PRIORITY_STYLES = {
  low: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  medium: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  high: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' },
};

export default function Board() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [project, setProject] = useState(null);
  [projectId];
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [newTitle, setNewTitle] = useState('');

  useEffect(() => {
    loadData();
  }, [projectId]);

  const loadData = async () => {
    try {
      const [tRes, pRes] = await Promise.all([
        api.get(`/tasks?projectId=${projectId}`),
        api.get(`/projects/${projectId}`),
      ]);
      setTasks(tRes.data.tasks || []);
      setProject(pRes.data.project);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to load board');
    } finally {
      setLoading(false);
    }
  };

  const grouped = {
    todo: tasks.filter((t) => t.status === 'todo'),
    in_progress: tasks.filter((t) => t.status === 'in_progress'),
    done: tasks.filter((t) => t.status === 'done'),
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      await api.post('/tasks', {
        projectId: Number(projectId),
        title: newTitle,
      });
      setNewTitle('');
      loadData();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create task');
    }
  };

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.patch(`/tasks/${id}`, { status });
      loadData();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      loadData();
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete task');
    }
  };

  const handleOpenModal = (task = null) => {
    setEditing(task);
    setOpen(true);
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-brand-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm text-slate-500">Loading board...</p>
        </div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-slate-500 hover:text-brand-600">
          <ArrowLeft className="w-4 h-4" /> Back to projects
        </button>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
            Board: {project.name}
          </span>
          <button onClick={() => handleOpenModal()} className="btn btn-outline text-xs px-2 py-1.5">
            <Plus className="w-3 h-3 mr-1" /> Add task
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex h-full gap-4 min-w-[calc(100vw-200px)]">
          {COLUMNS.map((col) => (
            <div
              key={col.id}
              className="flex flex-col w-[300px] min-w-[300px]"
              style={{ minWidth: '300px' }}
            >
              <div className="flex items-center justify-between px-3 py-2 mb-2 rounded-lg border border-slate-200 bg-slate-50">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  {col.title}
                </h3>
                <span className="text-xs font-medium px-2 py-0.5 rounded-full border text-slate-500 border-slate-200 bg-slate-200">
                  {grouped[col.id].length}
                </span>
              </div>
              <div className="flex-1 min-h-[100px] space-y-2 p-1" id={`col-${col.id}`}>
                {grouped[col.id].map((task) => (
                  <div
                    key={task.id}
                    className="card cursor-pointer group relative hover:shadow-md transition border-l-4 pl-3"
                    style={{ borderLeftColor: PRIORITY_STYLES[task.priority].bg.replace('bg-', 'border-') }}
                    onClick={() => handleOpenModal(task)}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className={`text-xs font-bold uppercase tracking-wider ${PRIORITY_STYLES[task.priority].text} ${PRIORITY_STYLES[task.priority].border} ${PRIORITY_STYLES[task.priority].bg} px-2 py-0.5 rounded`}>
                        {task.priority}
                      </span>
                      <MoreHorizontal className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100" />
                    </div>
                    <h4 className="font-medium text-slate-900 line-clamp-2">{task.title}</h4>
                    {task.assignee && (
                      <div className="flex items-center gap-1 mt-2">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-xs text-slate-500">{task.assignee}</span>
                      </div>
                    )}
                    {task.dueDate && (
                      <div className="flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3 h-3 text-amber-500" />
                        <span className="text-xs text-slate-500">
                          {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-2">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleUpdateStatus(task.id, 'todo'); }}
                        className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center hover:bg-brand-50 transition"
                        title="To Do"
                      />
                      <button
                        onClick={(e) => { e.stopPropagation(); handleUpdateStatus(task.id, 'in_progress'); }}
                        className="w-6 h-6 rounded-full border border-amber-300 flex items-center justify-center hover:bg-amber-50 transition"
                        title="In Progress"
                      >
                        <div className="w-2 h-2 bg-amber-500 rounded-full" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleUpdateStatus(task.id, 'done'); }}
                        className="w-6 h-6 rounded-full border border-emerald-300 flex items-center justify-center hover:bg-emerald-50 transition"
                        title="Done"
                      >
                        <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(task.id); }}
                        className="ml-auto p-1 text-slate-400 hover:text-red-600"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
                {grouped[col.id].length === 0 && (
                  <div className="py-4 text-center text-xs text-slate-400">Empty</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add / Edit Task Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              {editing ? 'Edit Task' : 'New Task'}
            </h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              try {
                if (editing) {
                  await api.patch(`/tasks/${editing.id}`, { title: newTitle });
                } else {
                  await api.post('/tasks', { projectId: Number(projectId), title: newTitle });
                }
                setOpen(false);
                setEditing(null);
                setNewTitle('');
                loadData();
              } catch (err) {
                alert(err.response?.data?.error || 'Failed to save task');
              }
            }}>
              <div className="space-y-3 mb-4">
                <label className="block text-sm font-medium text-slate-700">Task title</label>
                <input
                  type="text"
                  className="input"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="What needs to be done?"
                  autoFocus
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setOpen(false); setEditing(null); }}
                  className="btn btn-outline text-xs px-3 py-1.5"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary text-xs px-4 py-1.5">
                  {editing ? 'Save changes' : 'Create task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}