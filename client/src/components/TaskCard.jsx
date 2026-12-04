import { Clock, AlertCircle, CheckCircle2, Trash2 } from 'lucide-react';

const PRIORITY_STYLES = {
  low: { text: 'text-green-700', border: 'border-green-200', bg: 'bg-green-100' },
  medium: { text: 'text-amber-700', border: 'border-amber-200', bg: 'bg-amber-100' },
  high: { text: 'text-red-700', border: 'border-red-200', bg: 'bg-red-100' },
};

export default function TaskCard({ task, onStatusChange, onDelete }) {
  return (
    <div className="card cursor-pointer group relative hover:shadow-md transition border-l-4 pl-3"
      onClick={() => onStatusChange(task.id, task.status === 'done' ? 'todo' : 'done')}
    >
      <div className="flex justify-between items-start mb-1">
        <span className={`text-xs font-bold uppercase tracking-wider ${PRIORITY_STYLES[task.priority].text} ${PRIORITY_STYLES[task.priority].border} ${PRIORITY_STYLES[task.priority].bg} px-2 py-0.5 rounded`}>
          {task.priority}
        </span>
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
          onClick={(e) => { e.stopPropagation(); onStatusChange(task.id, 'todo'); }}
          className="w-6 h-6 rounded-full border border-slate-300 flex items-center justify-center hover:bg-brand-50 transition"
          title="To Do"
        />
        <button
          onClick={(e) => { e.stopPropagation(); onStatusChange(task.id, 'in_progress'); }}
          className="w-6 h-6 rounded-full border border-amber-300 flex items-center justify-center hover:bg-amber-50 transition"
          title="In Progress"
        >
          <div className="w-2 h-2 bg-amber-500 rounded-full" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onStatusChange(task.id, 'done'); }}
          className="w-6 h-6 rounded-full border border-emerald-300 flex items-center justify-center hover:bg-emerald-50 transition"
          title="Done"
        >
          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-500" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}
          className="ml-auto p-1 text-slate-400 hover:text-red-600"
          title="Delete"
        >
          <Trash2 className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}