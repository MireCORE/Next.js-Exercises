"use server";

import { revalidatePath } from "next/cache";
import { createTodo } from "../lib/todo";
import type { CreateTodoState } from "../types/create-todo-state";
import type { CreateTodoInput } from "../types/todo";

export async function createTodoAction(
  _previousState: CreateTodoState,
  formData: FormData,
): Promise<CreateTodoState> {
  const titleValue = formData.get("title");
  const title = typeof titleValue === "string" ? titleValue.trim() : "";
  const priorityValue = String(formData.get("priority") ?? "medium");

  if (!title) {
    return { status: "error", message: "Enter a task title." };
  }

  if (title.length > 200) {
    return { status: "error", message: "Use 200 characters or fewer." };
  }

  const allowedPriorities: CreateTodoInput["priority"][] = [
    "low",
    "medium",
    "high",
  ];

  if (
    !allowedPriorities.includes(
      priorityValue as CreateTodoInput["priority"],
    )
  ) {
    return { status: "error", message: "Choose a valid priority." };
  }

  const todoId = await createTodo({
    title,
    priority: priorityValue as CreateTodoInput["priority"],
  });

  if (!todoId) {
    return {
      status: "error",
      message: "Task could not be saved. Check your MongoDB connection and try again.",
    };
  }

  revalidatePath("/");

  return {
    status: "success",
    message: "Task created successfully.",
  };
}