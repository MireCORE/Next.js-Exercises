"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { fetchTodoById, updateTodo } from "../lib/todo";

export async function updateTodoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();

  if (!id || !title || title.length > 200) return;

  const existingTodo = await fetchTodoById(id);
  if (!existingTodo) return;

  const success = await updateTodo(id, { title });
  if (!success) return;

  revalidatePath("/");
  redirect("/");
}
