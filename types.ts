export type Priority = 'high' | 'standard';

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'image';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
  course?: string;
  completion: number;
  attachments?: Attachment[];
  createdAt: string;
  lastEdit: string;
}

export type Screen = 'today' | 'add-task' | 'task-details';
