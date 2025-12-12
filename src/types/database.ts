export interface UserProfile {
  id: string;
  full_name: string | null;
  language: 'en' | 'ar';
  created_at: string;
}

export interface Category {
  id: string;
  user_id: string;
  name: string;
  color: string;
  icon: string;
  created_at: string;
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskPriority = 'urgent' | 'pending' | 'normal';

export interface Task {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  description: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string | null;
  due_time: string | null;
  completed: boolean;
  created_at: string;
  // Joined data
  category?: Category;
  attachments?: Attachment[];
}

export interface Attachment {
  id: string;
  task_id: string;
  file_name: string;
  file_path: string;
  file_size: string | null;
  created_at: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  category_id?: string;
  priority?: 'urgent' | 'pending' | 'normal';
  due_date?: string;
  due_time?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  category_id?: string;
  priority?: TaskPriority;
  status?: TaskStatus;
  due_date?: string;
  due_time?: string;
  completed?: boolean;
}

export interface CreateCategoryInput {
  name: string;
  color?: string;
  icon?: string;
}
