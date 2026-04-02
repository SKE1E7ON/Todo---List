export enum Priority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

export enum Status {
  TODO = 'todo',
  PROGRESS = 'progress',
  DONE = 'done'
}

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  status: Status;
  progress: number;
}

export type TaskFormData = Omit<Task, 'id' | 'progress'>;