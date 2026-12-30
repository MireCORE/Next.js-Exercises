import Link from "next/link";
import { notFound } from "next/navigation";
import { updateTodoAction } from "../../actions/update";
import { fetchTodoById } from "../../lib/todo";
import { RelativeTime } from "../../components/relative-time";

export default async function EditTodoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const todo = await fetchTodoById(id);

  if (!todo) notFound();

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <section className="panel mt-8 p-6 sm:p-9">
        <div className="mb-8">
          <p className="eyebrow">TASK DETAILS</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Edit task</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Update the task title and priority.
          </p>
        </div>

        <form action={updateTodoAction} className="space-y-6">
          <input type="hidden" name="id" value={todo._id} />
          <div className="space-y-2">
            <label htmlFor="title" className="field-label">Task title</label>
            <input
              id="title"
              name="title"
              type="text"
              defaultValue={todo.title}
              maxLength={200}
              className="field-input"
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="priority" className="field-label">Priority</label>
            <select
              id="priority"
              name="priority"
              defaultValue={todo.priority ?? "medium"}
              className="field-input"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            <div className="flex items-center justify-between gap-4">
              <span>Status</span>
              <span className="font-medium text-slate-900">{todo.completed ? "Completed" : "Active"}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span>Created</span>
              <span className="font-medium text-slate-900"><RelativeTime date={todo.createdAt} /></span>
            </div>
            {todo.updatedAt ? (
              <div className="mt-3 flex items-center justify-between gap-4">
                <span>Last updated</span>
                <span className="font-medium text-slate-900"><RelativeTime date={todo.updatedAt} /></span>
              </div>
            ) : null}
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <Link href="/" className="button-secondary">Cancel</Link>
            <button type="submit" className="button-primary">Save changes</button>
          </div>
        </form>
      </section>
    </main>
  );
}
