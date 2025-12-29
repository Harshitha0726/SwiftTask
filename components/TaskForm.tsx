
import React, { useState } from 'react';
import { Task, Priority, Status } from '../types';

interface TaskFormProps {
  initialData?: Task;
  onSave: (data: any) => void;
  onCancel: () => void;
  title: string;
}

const TaskForm: React.FC<TaskFormProps> = ({ initialData, onSave, onCancel, title }) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    dueDate: initialData?.dueDate || '',
    priority: initialData?.priority || Priority.Medium,
    status: initialData?.status || Status.Todo,
  });

  const [errors, setErrors] = useState<{ title?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      setErrors({ title: 'Title is required' });
      return;
    }
    onSave(formData);
  };

  return (
    <div className="max-w-xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500 text-sm mt-1">Fill in the details for your task.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-700" htmlFor="title">Task Title *</label>
            <input 
              id="title"
              type="text" 
              placeholder="e.g., Update project documentation"
              className={`w-full px-4 py-3 bg-slate-50 border rounded-xl outline-none transition-all focus:ring-2 focus:ring-indigo-500 ${errors.title ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-200 focus:border-indigo-500'}`}
              value={formData.title}
              onChange={(e) => {
                setFormData({ ...formData, title: e.target.value });
                if (errors.title) setErrors({});
              }}
            />
            {errors.title && <p className="text-rose-500 text-xs font-medium ml-1">{errors.title}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-semibold text-slate-700" htmlFor="desc">Description</label>
            <textarea 
              id="desc"
              rows={3}
              placeholder="Provide more context (optional)..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700" htmlFor="due">Due Date</label>
              <input 
                id="due"
                type="date" 
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700" htmlFor="priority">Priority</label>
              <select 
                id="priority"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
              >
                <option value={Priority.Low}>Low</option>
                <option value={Priority.Medium}>Medium</option>
                <option value={Priority.High}>High</option>
              </select>
            </div>
          </div>

          {initialData && (
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-700" htmlFor="status">Status</label>
              <select 
                id="status"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all appearance-none cursor-pointer"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Status })}
              >
                <option value={Status.Todo}>Todo</option>
                <option value={Status.InProgress}>In Progress</option>
                <option value={Status.Done}>Done</option>
              </select>
            </div>
          )}

          <div className="flex gap-3 pt-4 border-t border-slate-50">
            <button 
              type="button" 
              onClick={onCancel}
              className="flex-1 px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="flex-1 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
            >
              {initialData ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
