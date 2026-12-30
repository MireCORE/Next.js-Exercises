# Daymark — Advanced Todo Practice

An advanced practice project based on the supplied Todo app.

## Stack

- Next.js 16 App Router
- React 19 (`useActionState`)
- TypeScript
- MongoDB Node.js driver
- Tailwind CSS 4

## Setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` (`Copy-Item .env.example .env.local` in PowerShell).
3. Add your MongoDB connection string to `MONGODB_URI` in `.env.local`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

## Scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript checks
- `npm run build` — create a production build

Complete the five tasks in `EXERCISES.md`. The UI and project structure are provided; the advanced data operations are intentionally unfinished.
