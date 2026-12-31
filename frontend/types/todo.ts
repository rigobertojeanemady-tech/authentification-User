// types/todo.ts

export type Priority = "Low" | "Medium" | "High";

export interface Todo {
  finished_at: string;
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  priority: Priority;
  created_at: string;
  updated_at: string;
}

export interface CreateTodoInput {
  title: string;
  description?: string | null;
  priority?: Priority;
}

export interface UpdateTodoInput {
  title?: string;
  description?: string | null;
  completed?: boolean;
  priority?: Priority;
}
