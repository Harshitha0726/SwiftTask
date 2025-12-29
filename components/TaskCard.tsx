
import React from 'react';
import { Task, Status, Priority } from '../types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Status) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getPriorityColor = (p: Priority) => {
    switch (p) {
      case Priority.High: return 'bg-rose-50 text-rose-700 border-rose-100';
      case Priority.Medium: return 'bg-amber-50 text-amber-700 border-amber-100';
      case Priority.Low: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
    }
  };

  const getStatusColor = (s: Status) => {
    switch (s) {
      case Status.Done: return 'text-slate-400 line-through';
      default: return 'text-slate-900';
    }
  };

  const formattedDate = task.dueDate 
    ? new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : 'No due date';

  return (
    <div className={`group bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col h-full ${task.status === Status.Done ? 'opacity-75' : ''}`}>
      <div className="flex items-start justify-between mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
          {task.priority}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </button>
          <button 
            onClick={() => onDelete(task.id)}
            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
          </button>
        </div>
      </div>

      <h3 className={`text-lg font-bold mb-2 ${getStatusColor(task.status)}`}>{task.title}</h3>
      {task.description && (
        <p className="text-slate-500 text-sm mb-4 line-clamp-2">{task.description}</p>
      )}

      <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-400 text-xs">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          {formattedDate}
        </div>
        
        <select 
          className={`text-xs font-semibold px-2 py-1 rounded-lg border focus:outline-none transition-colors ${
            task.status === Status.Done ? 'bg-slate-100 border-slate-200 text-slate-500' : 
            task.status === Status.InProgress ? 'bg-indigo-50 border-indigo-100 text-indigo-600' :
            'bg-slate-50 border-slate-200 text-slate-700'
          }`}
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value as Status)}
        >
          <option value={Status.Todo}>Todo</option>
          <option value={Status.InProgress}>Progress</option>
          <option value={Status.Done}>Done</option>
        </select>
      </div>
    </div>
  );
};

export default TaskCard;
