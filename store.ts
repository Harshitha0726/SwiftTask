
import { Task } from './types';

const STORAGE_KEY = 'swifttask_data_v1';

export const getTasks = (): Task[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const addTask = (task: Task) => {
  const tasks = getTasks();
  saveTasks([...tasks, task]);
};

export const updateTask = (updatedTask: Task) => {
  const tasks = getTasks();
  saveTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
};

export const deleteTask = (id: string) => {
  const tasks = getTasks();
  saveTasks(tasks.filter(t => t.id !== id));
};
