"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createTodoAction } from "../actions/create";
import { initialCreateTodoState } from "../types/create-todo-state";

export function CreateTodoForm() {
  const [state, formAction, isPending] = useActionState(
    createTodoAction,
    initialCreateTodoState,
  );

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="title" className="field-label">
          Task title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          maxLength={200}
          placeholder="What needs to get done?"
          className="field-input"
          required
          autoFocus
        />
        <p className="text-xs text-slate-500">Keep it clear and specific.</p>
      </div>

      <div className="space-y-2">
        <label htmlFor="priority" className="field-label">
          Priority
        </label>
        <select id="priority" name="priority" defaultValue="medium" className="field-input">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {state.message ? (
        <p
          role="status"
          aria-live="polite"
          className={`rounded-xl px-4 py-3 text-sm ${
            state.status === "success"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
        <Link href="/" className="button-secondary">
          Cancel
        </Link>
        <button type="submit" disabled={isPending} className="button-primary disabled:cursor-not-allowed disabled:opacity-60">
          {isPending ? "Saving…" : "Create task"}
        </button>
      </div>
    </form>
  );
}
