export const dynamic = "force-static";

export default function AboutPage() {
  return (
    <main className="container">
      <div className="eyebrow">Exercise 04 · Static Rendering</div>
      <h1>About Us</h1>
      <section className="panel">
        <span className="status-label">force-static</span>
        <h2>Welcome to our website.</h2>
        <p>
          This is a simple static page. Next.js can generate its HTML during the
          production build instead of rendering it again for every request.
        </p>
      </section>
      <a className="back-link" href="/">← Back to exercises</a>
    </main>
  );
}
