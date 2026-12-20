import { Suspense } from "react";

export const dynamic = "force-dynamic";

async function SlowComponent() {
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 3000);
  });

  return (
    <div>
      <span className="status-label">Loaded</span>
      <h2>Content Loaded!</h2>
      <p>The asynchronous component has finished waiting for three seconds.</p>
    </div>
  );
}

function LoadingFallback() {
  return (
    <div aria-live="polite">
      <span className="status-label">Please wait</span>
      <h2>Loading...</h2>
      <p>The slow component is still working.</p>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <main className="container">
      <div className="eyebrow">Exercise 05 · Streaming</div>
      <h1>Streaming with Suspense</h1>
      <p className="lead">
        The fallback can be sent to the browser while the slow server component is waiting.
      </p>
      <section className="panel">
        <Suspense fallback={<LoadingFallback />}>
          <SlowComponent />
        </Suspense>
      </section>
      <a className="back-link" href="/">← Back to exercises</a>
    </main>
  );
}
