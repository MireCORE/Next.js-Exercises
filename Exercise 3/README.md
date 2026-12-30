# Next.js Form Actions Exercises

Mashruucan waa **starter exercise** loogu talagalay Next.js App Router iyo TypeScript. Saddexda form iyo muuqaalka bogga waa diyaar; shaqadaada waa inaad dhammaystirto Server Actions-ka ku jira `app/actions.ts`.

> **Fiiro gaar ah:** Xalalka lama buuxin. Meelaha `TODO` ku qoran adiga ayaa code-ka ku qoraya.

## 1. Waxa loo baahan yahay

- Node.js 20.9 ama ka cusub.
- npm.
- VS Code ama editor kale.

## 2. Sida loo bilaabo

1. ZIP-ka ka fur computer-kaaga.
2. Fur folder-ka `nextjs-form-actions-exercises` gudaha VS Code.
3. Fur terminal-ka VS Code.
4. Ku rakib packages-ka:

   ```bash
   npm install
   ```

5. Bilow development server-ka:

   ```bash
   npm run dev
   ```

6. Browser-ka ka fur `http://localhost:3000`.

## 3. Layliyada

### Exercise 1 — Basic Form

Ka shaqee `submitEmail` gudaha `app/actions.ts`.

- Ka soo qaad email-ka `FormData` adigoo adeegsanaya `formData.get(...)`.
- Hubi in qiimuhu yahay string sax ah oo aan madhnayn.
- Email-ka ku qor `console.log` gudaha Server Action-ka. Log-ga ka eeg terminal-ka uu `npm run dev` ka socdo, ma aha browser console.
- Marka guul la gaaro, soo celi fariinta saxda ah: `Thanks for submitting!`.

### Exercise 2 — Required Field

Ka shaqee `submitPassword` gudaha `app/actions.ts`.

- Input-ku waa inuu ahaadaa `type="password"` (hore ayaa loogu diyaariyey).
- Password-ka ka soo qaad `FormData`.
- Hubinta ugu muhiimsan ku samee server-ka.
- Haddii dhererku ka yar yahay 6 xaraf, soo celi fariin error ah oo cad.
- Haddii uu gaaro 6 xaraf ama ka badan, soo celi success message.
- **Ha ku qorin password-ka logs-ka, hana kaydin.**

### Exercise 3 — Full Name Greeting

Ka shaqee `submitFullName` gudaha `app/actions.ts`.

- Ka soo qaad `firstName` iyo `lastName` `FormData`.
- Hubi in labaduba yihiin strings.
- Soo celi greeting sidan oo kale ah: `Hello Ahmed Ali!`.
- Fariinta waa inay ka muuqataa bogga hoostiisa form-ka.

## 4. Xeerar muhiim ah

- Ha beddelin `name` attributes-ka inputs-ka: `email`, `password`, `firstName`, iyo `lastName`.
- Isticmaal Server Actions; ha u wareejin hawsha server-ka browser-ka.
- `console.log` ee Server Action-ka wuxuu ka muuqdaa terminal-ka server-ka.
- Ha gelin passwords ama secrets gudaha logs-ka.
- Fariimaha guusha iyo qaladka waa inay ku soo noqdaan state-ka Server Action-ka.

## 5. Sida loo tijaabiyo

- Email: geli email sax ah, gudbi form-ka, eeg terminal-ka, hubi fariinta guusha.
- Password: marka hore tijaabi 5 xaraf (waa inuu error muujiyaa), kadib 6 xaraf (waa inuu guuleystaa).
- Full name: geli `Ahmed` iyo `Ali`, hubi in boggu muujiyo `Hello Ahmed Ali!`.
- Ugu dambayn socodsii:

  ```bash
  npm run build
  ```

## 6. Waxa aad ii soo dirayso

Marka aad dhammayso, xir ama jooji dev server-ka, kadib ZIP garee folder-ka mashruuca adigoo ka reebaya `node_modules` iyo `.next` si ZIP-ku u yaraado. Halkan igu soo geli ZIP-ka. Waxaan hubin doonaa code-ka iyo saddexda xaaladood ee tijaabada, kadibna waxaan kuu sheegi doonaa wixii saxan iyo wixii u baahan sixid.
