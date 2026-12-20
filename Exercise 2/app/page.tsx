import Link from "next/link";

const exercises = [
  {
    number: "01",
    title: "Server Component",
    description: "Fetch products from an API and display five titles.",
    href: "/products",
  },
  {
    number: "02",
    title: "Client Component",
    description: "Use state and a button to build an interactive counter.",
    href: "/counter",
  },
  {
    number: "03",
    title: "SSR Simulation",
    description: "Render the current time for each page request.",
    href: "/time",
  },
  {
    number: "04",
    title: "Static Page",
    description: "Force a page to be statically rendered at build time.",
    href: "/about",
  },
  {
    number: "05",
    title: "Streaming",
    description: "Use Suspense to show a fallback while content loads.",
    href: "/streaming",
  },
];

export default function HomePage() {
  return (
    <main className="container">
      <div className="eyebrow">Hands-on practice</div>
      <h1>Learn Next.js by building.</h1>
      <p className="lead">
        This project contains five small exercises. Open each page, inspect the
        code, and experiment with it to understand how the Next.js App Router works.
      </p>

      <section className="exercise-grid" aria-label="Next.js exercises">
        {exercises.map((exercise) => (
          <Link className="exercise-card" href={exercise.href} key={exercise.number}>
            <span className="card-number">EXERCISE {exercise.number}</span>
            <h2>{exercise.title}</h2>
            <p>{exercise.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
