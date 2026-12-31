import axios from "axios";
import { Todo, CreateTodoInput, UpdateTodoInput } from "@/types/todo";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getTodos = async (): Promise<Todo[]> => {
  const { data } = await api.get<Todo[]>("todos/");
  return data;
};

export const createTodo = async (input: CreateTodoInput): Promise<Todo> => {
  const { data } = await api.post<Todo>("todos/", input);
  return data;
};

export const updateTodo = async (id: number, input: UpdateTodoInput): Promise<Todo> => {
  const { data } = await api.patch<Todo>(`todos/${id}/`, input);
  return data;
};

export const deleteTodo = async (id: number): Promise<void> => {
  await api.delete(`todos/${id}/`);
};
