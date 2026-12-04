import { Link } from 'react-router-dom';

export default function ProjectCard({ project, onDelete }) {
  return (
    <Link to={`/board/${project.id}`} className="card p-4 hover:border-brand-300 transition group block">
      <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: project.color }} />
      <h3 className="font-semibold text-slate-900 mb-1 truncate">{project.name}</h3>
      <p className="text-xs text-slate-500">{project.task_count || 0} tasks</p>
    </Link>
  );
}