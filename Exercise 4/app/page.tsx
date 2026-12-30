import Link from "next/link";
import { bulkTodoAction } from "./actions/bulk";
import { deleteTodo } from "./actions/delete";
import { searchTodosAction } from "./actions/search";
import { toggleTodo } from "./actions/toggle";
import { fetchTodos } from "./lib/todo";
import { RelativeTime } from "./components/relative-time";
import type { Todo, TodoStatusFilter } from "./types/todo";

type HomeProps = {
  searchParams: Promise<{
    q?: string;
    status?: string;
  }>;
};

function priorityStyles(priority: NonNullable<Todo["priority"]>) {
  switch (priority) {
    case "high":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "low":
      return "bg-sky-50 text-sky-700 ring-sky-200";
    default:
      return "bg-amber-50 text-amber-700 ring-amber-200";
  }
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const query = params.q ?? "";
  const status: TodoStatusFilter = ["all", "active", "completed"].includes(
    params.status ?? "all",
  )
    ? (params.status as TodoStatusFilter) ?? "all"
    : "all";

  const [allTodos, todos] = await Promise.all([
    fetchTodos(),
    fetchTodos({ query, status }),
  ]);

  const activeCount = allTodos.filter((todo) => !todo.completed).length;
  const completedCount = allTodos.filter((todo) => todo.completed).length;
  const highPriorityCount = allTodos.filter((todo) => todo.priority === "high").length;
  const sortedTodos = [...todos];

  // TODO: Sort tasks by high, medium, then low priority.

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950 text-lg text-white">✓</span>
              <span className="text-sm font-semibold tracking-wide text-slate-700">DAYMARK</span>
            </div>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">Personal workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Your tasks, in focus.</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500">
              Keep priorities clear, make progress, and stay on top of the details.
            </p>
          </div>
          <Link href="/new" className="button-primary w-full sm:w-auto">
            <span aria-hidden="true" className="text-lg leading-none">＋</span>
            Add a task
          </Link>
        </header>

        <section aria-label="Task overview" className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="stat-card">
            <p className="stat-label">Total tasks</p>
            <p className="stat-value">{allTodos.length}</p>
            <p className="stat-note">Across your workspace</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Active</p>
            <p className="stat-value">{activeCount}</p>
            <p className="stat-note">Still in progress</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Completed</p>
            <p className="stat-value">{completedCount}</p>
            <p className="stat-note">Already checked off</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">High priority</p>
            <p className="stat-value">{highPriorityCount}</p>
            <p className="stat-note">Needs extra attention</p>
          </div>
        </section>

        <section className="panel mt-8 overflow-hidden">
          <div className="flex flex-col gap-5 border-b border-slate-100 p-5 sm:p-7">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">TASK MANAGER</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">All tasks</h2>
              </div>
              <p className="text-sm text-slate-500">{todos.length} shown</p>
            </div>

            <form action={searchTodosAction} className="grid gap-3 md:grid-cols-[minmax(0,1fr)_190px_auto]">
              <label className="relative block">
                <span className="sr-only">Search tasks</span>
                <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
                <input
                  type="search"
                  name="query"
                  defaultValue={query}
                  placeholder="Search tasks..."
                  className="field-input pl-9"
                />
              </label>
              <label>
                <span className="sr-only">Filter by completion</span>
                <select name="status" defaultValue={status} className="field-input">
                  <option value="all">All tasks</option>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                </select>
              </label>
              <button type="submit" className="button-dark">Search &amp; filter</button>
            </form>
          </div>

          <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <div>
              <p className="text-sm font-medium text-slate-800">Bulk actions</p>
              <p className="mt-0.5 text-xs text-slate-500">Select tasks below, then choose an action.</p>
            </div>
            <form id="bulk-actions" action={bulkTodoAction} className="flex flex-wrap gap-2">
              <button form="bulk-actions" name="operation" value="complete" className="button-small" type="submit">Mark complete</button>
              <button form="bulk-actions" name="operation" value="incomplete" className="button-small" type="submit">Mark active</button>
              <button form="bulk-actions" name="operation" value="delete" className="button-small-danger" type="submit">Delete selected</button>
            </form>
          </div>

          {sortedTodos.length === 0 ? (
            <div className="px-6 py-16 text-center sm:py-20">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600">✦</div>
              <h3 className="mt-5 text-base font-semibold text-slate-900">No tasks found</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                Try a different search or create a new task to get started.
              </p>
              <Link href="/new" className="button-primary mt-6">Create your first task</Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {sortedTodos.map((todo) => {
                const priority = todo.priority ?? "medium";

                return (
                  <article key={todo._id} className="flex items-start gap-3 px-5 py-5 transition-colors hover:bg-slate-50/70 sm:gap-4 sm:px-7">
                    <input
                      aria-label={`Select ${todo.title}`}
                      type="checkbox"
                      name="ids"
                      value={todo._id}
                      form="bulk-actions"
                      className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                    />

                    <form action={toggleTodo.bind(null, todo._id)} className="mt-0.5">
                      <button
                        type="submit"
                        aria-label={todo.completed ? "Mark task active" : "Mark task complete"}
                        className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs transition-colors ${
                          todo.completed
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-slate-300 bg-white text-transparent hover:border-indigo-500"
                        }`}
                      >
                        ✓
                      </button>
                    </form>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className={`break-words text-sm font-semibold ${todo.completed ? "text-slate-400 line-through" : "text-slate-900"}`}>
                          {todo.title}
                        </h3>
                        <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ring-1 ring-inset ${priorityStyles(priority)}`}>
                          {priority}
                        </span>
                        {todo.completed ? (
                          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">Completed</span>
                        ) : null}
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span>Created <RelativeTime date={todo.createdAt} /></span>
                        {todo.updatedAt ? (
                          <span>Updated <RelativeTime date={todo.updatedAt} /></span>
                        ) : null}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <Link href={`/edit/${todo._id}`} className="icon-button" aria-label={`Edit ${todo.title}`} title="Edit task">✎</Link>
                      <form action={deleteTodo.bind(null, todo._id)}>
                        <button type="submit" className="icon-button hover:bg-rose-50 hover:text-rose-600" aria-label={`Delete ${todo.title}`} title="Delete task">⌫</button>
                      </form>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <footer className="mt-6 flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>Daymark · Personal task workspace</span>
          <span>Built with Next.js, React and MongoDB</span>
        </footer>
      </div>
    </main>
  );
}
