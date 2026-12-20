# Next.js Routing Exercises

Mashruucan wuxuu ka kooban yahay afarta Next.js App Router exercise:

1. **Grouped Routes** — `app/(dashboard)/notifications/page.tsx` → `/notifications`
2. **Dynamic User Route** — `app/users/[username]/page.tsx` → `/users/ahmed`
3. **Optional Catch-All Blog Route** — `app/blog/[[...slug]]/page.tsx` → `/blog`, `/blog/news`, `/blog/news/nextjs`
4. **API User Profile** — `app/api/users/[username]/route.ts` → `/api/users/ahmed`

## Requirements

- Node.js 20.9.0 ama ka cusub (Next.js 16 wuxuu u baahan yahay Node.js 20.9.0+).
- npm.

## Bilaabidda project-ka

1. ZIP-ka extract garee.
2. Folder-ka `nextjs-routing-exercises` ku fur VS Code.
3. Terminal-ka ka dhex fur folder-ka project-ka.
4. Ku rakib dependencies:

   ```bash
   npm install
   ```

5. Bilaaw development server-ka:

   ```bash
   npm run dev
   ```

6. Fur `http://localhost:3000`.

## Routes-ka tijaabi

| Exercise | URL | Natiijada la filayo |
|---|---|---|
| Grouped Routes | `/notifications` | Notifications |
| Dynamic User | `/users/ahmed` | Welcome, ahmed |
| Optional Catch-All | `/blog` | You visited: / |
| Optional Catch-All | `/blog/news` | You visited: /news |
| Optional Catch-All | `/blog/news/nextjs` | You visited: /news/nextjs |
| API User Profile | `/api/users/ahmed` | `{"username":"ahmed"}` |

## Hubinta project-ka

```bash
npm run lint
npm run build
```

Kadib build-ka, production server-ka waxaa lagu bilaabi karaa:

```bash
npm run start
```

## Fiiro gaar ah

- `params` waa `Promise` waxaana lagu helayaa `await params`.
- `[[...slug]]` waa Optional Catch-All, sidaas darteed `/blog` wuu shaqaynayaa xitaa marka `slug` aanu jirin.
- `route.ts` wuxuu abuuraa API Route Handler, mana aha page UI ah.
- `node_modules` kuma jiro ZIP-ka; `npm install` ayaa kuu soo dejinaya dependencies-ka.
