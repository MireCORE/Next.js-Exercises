import Link from "next/link";
import { CreateTodoForm } from "../components/create-todo-form";

export default function NewTodoPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-16">
      <Link href="/" className="back-link">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <section className="panel mt-8 p-6 sm:p-9">
        <div className="mb-8">
          <p className="eyebrow">NEW TASK</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Create a task</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Add a task and choose the priority that fits it.
          </p>
        </div>
        <CreateTodoForm />
      </section>
    </main>
  );
}
