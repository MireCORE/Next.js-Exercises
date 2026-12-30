"use server";

import { revalidatePath } from "next/cache";

export async function bulkTodoAction(formData: FormData) {
  const ids = formData.getAll("ids").map(String).filter(Boolean);
  const operation = String(formData.get("operation") ?? "");

  if (ids.length === 0) return;

  // TODO: Validate IDs, perform the selected bulk operation, and update timestamps.
  void operation;
  revalidatePath("/");
}
