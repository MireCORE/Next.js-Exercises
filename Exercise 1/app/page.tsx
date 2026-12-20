const exercises = [
  { title: "1. Grouped Routes", href: "/notifications", description: "Route group folder: (dashboard)" },
  { title: "2. Dynamic User Route", href: "/users/ahmed", description: "Dynamic segment: [username]" },
  { title: "3. Optional Catch-All Blog Route", href: "/blog/news/nextjs", description: "Optional catch-all segment: [[...slug]]" },
  { title: "4. API User Profile", href: "/api/users/ahmed", description: "Route Handler: route.ts (JSON response)" },
];

export default function HomePage() {
  return (
    <main>
      <h1>Next.js Routing Exercises</h1>
      <p>Choose an exercise below to test its route.</p>
      <ul>
        {exercises.map((exercise) => (
          <li key={exercise.href}>
            <a href={exercise.href}>{exercise.title}</a>
            <div><small>{exercise.description}</small></div>
          </li>
        ))}
      </ul>
      <p>For the optional catch-all route, also try <a href="/blog">/blog</a> and <a href="/blog/news">/blog/news</a>.</p>
    </main>
  );
}
