
import React, { useState, useEffect, useMemo } from 'react';
import { Task, View, Priority, Status } from './types';
import { getTasks, addTask, updateTask, deleteTask as removeTask } from './store';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import Header from './components/Header';
import DeleteConfirm from './components/DeleteConfirm';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Load initial data
  useEffect(() => {
    setTasks(getTasks());
  }, []);

  // Show feedback for a short time
  useEffect(() => {
    if (feedback) {
      const timer = setTimeout(() => setFeedback(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [feedback]);

  const handleCreate = (newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const task: Task = {
      ...newTask,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    addTask(task);
    setTasks(getTasks());
    setCurrentView('dashboard');
    setFeedback({ message: 'Task created successfully!', type: 'success' });
  };

  const handleUpdate = (updatedFields: Partial<Task>) => {
    if (!editingTask) return;
    const updated: Task = {
      ...editingTask,
      ...updatedFields,
      updatedAt: new Date().toISOString(),
    };
    updateTask(updated);
    setTasks(getTasks());
    setEditingTask(null);
    setCurrentView('dashboard');
    setFeedback({ message: 'Task updated successfully!', type: 'success' });
  };

  const handleDelete = () => {
    if (!deletingTaskId) return;
    removeTask(deletingTaskId);
    setTasks(getTasks());
    setDeletingTaskId(null);
    setCurrentView('dashboard');
    setFeedback({ message: 'Task deleted successfully!', type: 'success' });
  };

  const navigateToEdit = (task: Task) => {
    setEditingTask(task);
    setCurrentView('edit');
  };

  const navigateToDelete = (id: string) => {
    setDeletingTaskId(id);
    setCurrentView('delete-confirm');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            tasks={tasks} 
            onEdit={navigateToEdit} 
            onDelete={navigateToDelete} 
            onCreate={() => setCurrentView('create')}
            onStatusChange={(id, status) => {
              const task = tasks.find(t => t.id === id);
              if (task) {
                updateTask({ ...task, status, updatedAt: new Date().toISOString() });
                setTasks(getTasks());
              }
            }}
          />
        );
      case 'create':
        return (
          <TaskForm 
            onSave={handleCreate} 
            onCancel={() => setCurrentView('dashboard')} 
            title="Create New Task"
          />
        );
      case 'edit':
        return editingTask ? (
          <TaskForm 
            initialData={editingTask} 
            onSave={handleUpdate} 
            onCancel={() => {
              setEditingTask(null);
              setCurrentView('dashboard');
            }} 
            title="Edit Task"
          />
        ) : null;
      case 'delete-confirm':
        return (
          <DeleteConfirm 
            onConfirm={handleDelete} 
            onCancel={() => {
              setDeletingTaskId(null);
              setCurrentView('dashboard');
            }} 
          />
        );
      default:
        return <div>404 Not Found</div>;
    }
  };

  return (
    <div className="min-h-screen pb-12">
      <Header onHome={() => setCurrentView('dashboard')} />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {feedback && (
          <div className={`mb-6 p-4 rounded-lg shadow-sm border ${
            feedback.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' : 'bg-red-50 border-red-200 text-red-800'
          } animate-in fade-in slide-in-from-top-4 duration-300`}>
            {feedback.message}
          </div>
        )}
        
        {renderView()}
      </main>
    </div>
  );
};

export default App;
