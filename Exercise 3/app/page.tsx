import ExerciseForms from "./components/exercise-forms";

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">NEXT.JS · APP ROUTER · PRACTICE</p>
        <h1>Forms &amp; Server Actions</h1>
        <div className="hero-meta">
          <span>3 Exercises</span>
          <span>TypeScript</span>
          <span>Server Actions</span>
        </div>
      </header>

      <ExerciseForms />

      <footer className="footer-note">
        <p>
          Ujeeddadu waa inaad adigu buuxiso meelaha <code>TODO</code> ku qoran.
          Ha ka raadin xal diyaar ah gudaha mashruucan.
        </p>
      </footer>
    </main>
  );
}
