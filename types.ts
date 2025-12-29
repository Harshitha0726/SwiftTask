
export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High'
}

export enum Status {
  Todo = 'Todo',
  InProgress = 'In Progress',
  Done = 'Done'
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority: Priority;
  status: Status;
  createdAt: string;
  updatedAt: string;
}

export type View = 'dashboard' | 'create' | 'edit' | 'delete-confirm';
