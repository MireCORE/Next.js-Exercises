import Counter from "./Counter";

export default function CounterPage() {
  return (
    <main className="container">
      <div className="eyebrow">Exercise 02 · Client Component</div>
      <h1>Client Component</h1>
      <p className="lead">This page is a Server Component that imports and renders a Client Component.</p>
      <Counter />
      <a className="back-link" href="/">← Back to exercises</a>
    </main>
  );
}
