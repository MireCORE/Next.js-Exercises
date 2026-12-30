"use server";

import { redirect } from "next/navigation";

export async function searchTodosAction(formData: FormData) {
  const query = String(formData.get("query") ?? "").trim();
  const status = String(formData.get("status") ?? "all");
  const params = new URLSearchParams();

  if (query) params.set("q", query);
  if (["all", "active", "completed"].includes(status) && status !== "all") {
    params.set("status", status);
  }

  const search = params.toString();
  redirect(search ? `/?${search}` : "/");
}
