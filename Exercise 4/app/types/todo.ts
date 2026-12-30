export type TodoPriority = "low" | "medium" | "high";

export type TodoStatusFilter = "all" | "active" | "completed";

export type Todo = {
  _id: string;
  title: string;
  completed: boolean;
  priority?: TodoPriority;
  createdAt: string;
  updatedAt?: string;
};

export type TodoFilters = {
  query?: string;
  status?: TodoStatusFilter;
};

export type CreateTodoInput = {
  title: string;
  completed?: boolean;
  priority?: TodoPriority;
};

export type UpdateTodoInput = {
  title?: string;
  completed?: boolean;
  priority?: TodoPriority;
};
