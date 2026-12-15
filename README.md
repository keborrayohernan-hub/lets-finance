# Let's Finance (Expo)

An Expo (React Native) build of every screen on the **Redo of Screens** page of the "FINAL SCREENS REDO FOR TUES" Figma file. It uses the design's colors, type styles, spacing, icons and images.

## Run it

```bash
npm install
npx expo start            # scan the QR code with Expo Go, or press i / a for a simulator
```

On a Mac you can also double-click `Start Lets Finance.command`. It installs the packages, then starts Expo with a tunnel so a phone on any Wi-Fi can connect.

To build the web version locally: `npm run build` (output in `dist/`).

The project targets Expo SDK 54. If Expo Go reports that the project uses an unsupported SDK, run `npx expo install expo@latest --fix` and start again.

## Deploy to Vercel

The repo is ready for Vercel as is. `vercel.json` tells Vercel to run `npm ci` and `npx expo export --platform web`, publish the `dist/` folder, and send every page address to `index.html` (the app is a single-page web app). Import the GitHub repo in Vercel with the default settings; no environment variables are needed. Each push to the main branch redeploys the site.

## Phone preview on a computer

After a web build, open `/phone.html` (for example http://localhost:4321/phone.html). It shows the app inside an iPhone-style frame at the Figma size (430 × 932), with the 59 pt status bar and 34 pt home indicator. The page is `public/phone.html`; when the app runs inside it, `app/_layout.tsx` uses those safe areas.

## Font

The app uses **Aileron**, the typeface from the Figma file (free, CC0). The four weights (Light, Regular, SemiBold, Bold) are in `assets/fonts/` as .ttf files, converted from Fontsource's `@fontsource/aileron@5.3.0` (latin characters). They're loaded in `src/fonts.ts`.

## How the app flows

Welcome → How old are you? → Connect your bank → Create account → Home.

Each onboarding step must be finished before Continue works: an age, at least one goal and any goal follow-up answers; at least one connected bank; and a name plus a valid email. Until then the button looks faded, and tapping it shows what's missing.

The name typed on "You're Almost There!" picks the demo user: a name starting with **Sofia** shows Sofia's screens (the teen top row in Figma); **Ethan**, or any other name, shows Ethan's (Upcoming Payments and Credit Score). This is `personaForName` in `src/state.tsx`.

On "How Old Are You?", picking **Saving up for a major purchase** asks what the user is saving for and how much they need; picking **Pay back my debt** asks how much they need to pay back. The answers are kept in app state (`purchaseItem`, `purchaseAmount`, `debtAmount` in `src/state.tsx`).

On "Connect To Your Bank", both buttons open a searchable list of real US banks (`src/data/banks.ts`). Picking one shows it as connected with the bank's logo (icons in `assets/images/banks`, from each bank's website or its official App Store app). Nothing signs in or connects.

| Figma frame | File |
|---|---|
| Lets Finance App | `app/index.tsx` |
| Question 1 / 2 / 3 (and 4–6) | `app/onboarding/age.tsx`, `bank.tsx`, `account.tsx` |
| Sofia's / Ethan's Dashboard | `app/(tabs)/home.tsx` |
| Sofia's / Ethan's transactions | `app/(tabs)/transactions.tsx` (Home → See All) |
| Article (Lets learn), A-C … R-W | `app/(tabs)/learn.tsx` (Articles / Financial Terms switch) |
| 7 article pages | `app/article/[id].tsx` |
| quiz 1 – 7 | `app/(tabs)/quiz/[id].tsx` (opens from the end of each article) |
| Budget | `app/(tabs)/budget.tsx` |
| Advice | `app/(tabs)/advice.tsx` (tap the overspending bubble on Budget) |
| Spendings | `app/(tabs)/spendings.tsx` (tap a category to open it) |
| Account, Settings, Notifications | `app/account.tsx`, `app/settings.tsx`, `app/notifications.tsx` |

- Design tokens (colors, radii, text styles) are in `src/theme.ts`.
- Screen content is in `src/data/`.
- Icons are the Figma vectors, in `src/components/Icon.tsx`.

## Changes from the Figma file

These were fixed in the app. The Figma file itself is unchanged.

- **Budget split:** the label said "Wants – 30%". The numbers work out to 50 / 30 / 20, so it now says 20%. Each line's percentage is now labeled "% of needs/savings/wants", because that's what the figure measures.
- **Quiz answer keys:** quiz 1 Q3 should be False. Quiz 2 Q2 marked the wrong account type as correct. Quiz 7 Q5 marked "stop working immediately" as correct. Duplicate options were removed in quiz 2 Q3 and quiz 4 Q4.
- **Quiz questions:** quiz 3 Q5 and quiz 4 Q4 had questions pasted in from other quizzes, so their text was rewritten to match their answer choices.
- **Glossary:** APR, ATM, BNPL, Deductible, Interest and Scam had definitions copied from other terms. Each now has its own definition.
- **Articles:** two article pages had the wrong title or author. They now match their cards.
- **Sentences and lists:** the Figma text breaks some article sentences in the middle to fit the frame. They're joined in the app, and the bulleted and numbered lists are real lists.
- **Typos:** "You're Almost There", "recommend", "Necessities", "than usual" and a few others.
- **Sofia's transactions:** the dashboard and the Transactions screen show different amounts. Both now use the dashboard amounts.
- **Search Term (Financial Terms):** Figma shows the empty box. In the app it searches every term A–W as you type: names first, then definitions if no name matches.
- **Added behavior:** the design had no selected or answered states, so these use the design's own colors. Selected answers turn brand teal. Quiz answers turn green (`#669C63`) when right and salmon (`#F59F99`) when wrong.
