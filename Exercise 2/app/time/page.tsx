export const dynamic = "force-dynamic";

export default function TimePage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <main className="container">
      <div className="eyebrow">Exercise 03 · Dynamic Rendering</div>
      <h1>Server-rendered time</h1>
      <p className="lead">This value is generated on the server for each request.</p>
      <section className="panel">
        <span className="status-label">force-dynamic</span>
        <p className="time-value">{currentTime}</p>
        <p>Refresh this page to request a newly rendered time.</p>
      </section>
      <a className="back-link" href="/">← Back to exercises</a>
    </main>
  );
}
