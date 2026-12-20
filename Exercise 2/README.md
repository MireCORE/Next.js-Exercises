# Next.js Exercises

A small Next.js App Router project containing the five exercises:

1. **Server Component** — fetches products from `https://dummyjson.com/products` and displays the first five titles.
2. **Client Component** — a counter using `"use client"` and `useState`.
3. **SSR Simulation** — displays the current server time and uses `dynamic = "force-dynamic"`.
4. **Static Page** — an About page using `dynamic = "force-static"`.
5. **Streaming** — uses `Suspense` with a three-second asynchronous component.

## Requirements

- Node.js 20.9 or newer (use a current supported Node.js LTS release).
- npm.
- Internet access is required for the products exercise because it calls DummyJSON.

## Run the project

Open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

## Exercise routes

| Exercise | URL |
| --- | --- |
| Home | `/` |
| Server Component | `/products` |
| Client Component | `/counter` |
| SSR Simulation | `/time` |
| Static Page | `/about` |
| Streaming | `/streaming` |

## Check the production build

```bash
npm run typecheck
npm run build
npm run start
```

After `npm run build`, inspect the route summary printed by Next.js. The `/about` route should be marked as statically generated. The `/time` and `/streaming` routes are configured for dynamic rendering.

## Notes

- The project uses the Next.js App Router and TypeScript.
- The package file uses the current `latest` releases of Next.js, React, and TypeScript. `npm install` will resolve the versions available when you install.
- The project intentionally does not enable `cacheComponents` in `next.config.ts`, because these exercises demonstrate the route segment `dynamic` configuration.
- `Loading...` is the Suspense fallback. In some environments, response buffering can make a short fallback harder to observe; test `/streaming` in the development server or with the production server.
