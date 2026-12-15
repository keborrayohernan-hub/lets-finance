# Let's Finance — project notes for Claude Code

Expo (React Native) app built from the Figma file "FINAL SCREENS REDO FOR TUES" (page "Redo of Screens",
file key 0CEem7eZlFbKzWZOMysYrZ), updated 2026-12-15. It replaced "FINAL SCREENS (WITH FRAMES)"
(n2JmSgwrHNPtSiII4X3ABg) and "Adding AI" (jOyFFWL8e1e1Tbj9wYJZPB); most frame ids are the same. A budgeting and money-education app for teens and young adults.
The owner (Kelly) is a designer and new to the terminal: explain steps plainly and run commands for her.

## Stack
- Expo SDK 54, expo-router 6 (file-based routes in `app/`), TypeScript, react-native-svg.
- No UI library: styles use the design tokens in `src/theme.ts` (colors, radii, Figma text styles).
- Current style: background `#FAFAFA`; dashboard, transaction and article cards are white with a 1 pt `#D1D5DB` outline
  (`outlinedCard` in `src/theme.ts`); the balance card is `#46A7B9` with a VISA logo; Budget colors each group
  (Needs `#A0D2DB`/`#6BB9C7`, Savings `#46A7B9`, Wants `#2A646F`). Grey fill `#E9E9EB` with no outline: bank rows,
  Spendings rows, Advice cards, secondary buttons, the Articles/Financial Terms switch and the Weekly Tips row.
  Question 1 tiles are outlined with no fill. Switches are `#388694` on Notifications, `#A0D2DB` in onboarding.
- Learn > Financial Terms has a working Search Term box (`searchGlossary` in `app/(tabs)/learn.tsx`).
- `articles.json` blocks are `h`, `p` or `ul` (`ordered: true` for numbers). Mid-sentence line breaks from Figma were joined.
- `designTop(y, insets.top)` converts a y position from the 430×932 Figma frames (59 pt status bar)
  into a real-device offset. Keep spacing matched to the Figma values.
- Font: Aileron, bundled as assets/fonts/Aileron-{Light,Regular,SemiBold,Bold}.ttf (converted from
  @fontsource/aileron@5.3.0 WOFF, latin subset) and loaded in `src/fonts.ts`.

## Structure
- `app/index.tsx`: welcome. `app/onboarding/{age,bank,account}.tsx`: Questions 1–3
  (`account.tsx?edit=1` doubles as Edit Profile).
- `app/(tabs)/`: home, learn, budget, spendings, plus hidden tab routes advice, transactions,
  quiz/[id] (these show the nav bar). The custom nav bar is in `src/components/NavBar.tsx`.
- `app/article/[id].tsx`, `app/account.tsx`, `app/settings.tsx`, `app/notifications.tsx`.
- Data: `src/data/personas.ts` (Sofia and Ethan), `src/data/content.ts` (budget, spendings,
  advice, article cards), plus `articles.json`, `glossary.json` and `quizzes.json`, which were
  generated from the Figma text.
- The persona follows the Full Name typed in onboarding (`personaForName` in `src/state.tsx`): "Sofia" → Sofia,
  "Ethan" or anything else → Ethan. The bank step has a demo picker of real US banks (`src/data/banks.ts`,
  logos in assets/images/banks: 13 from Google's favicon service, and Citizens, Discover, Navy Federal, Truist,
  U.S. Bank from their official App Store app icons (the favicons were blurry); no real connection or login). Kelly asked for no
  "Demo only" or "not affiliated with any bank" note.
- Question 1 asks follow-ups when "Saving up for a major purchase" (what + how much) or "Pay back my debt"
  (how much) is picked; stored as purchaseItem / purchaseAmount / debtAmount in state, not used elsewhere yet.
- Kelly asked not to show any "Sofia's/Ethan's screens will open" hint on the name field.
- Transitions: root Stack slides from the right (300 ms), (tabs) fades in; tabs cross-fade (`animation: 'fade'`).
  On web, `src/components/ScreenTransition.tsx` (Stack `screenLayout`) fades and nudges pages in, since the
  native slide doesn't run in browsers.
- `public/phone.html` shows the web build in an iPhone frame (iframe); `app/_layout.tsx` gives it 59/34 pt insets.
- Icons are Figma vector paths in `src/components/Icon.tsx`; images are in `assets/images`
  (exported from Figma).

## Deliberate fixes vs. the Figma file (see README)
Budget "Wants" is 20% (not 30%); quiz answer keys were corrected; six glossary definitions that had
been pasted from other terms were rewritten; article titles/authors were matched to their cards;
typos were fixed.

## Current status
- Two copies on Kelly's Mac: ~/Desktop/Final Let's Finance App (linked to GitHub) and ~/Downloads/lets-finance
  (not a git repo). The 2026-12-15 Figma update was made in Downloads and committed to GitHub through the API,
  so the Desktop copy is behind. It also has an uncommitted Expo SDK 58 upgrade (package.json, package-lock.json,
  app.json, NavBar.tsx, ScreenTransition.tsx) that must be kept and combined with this update; NavBar.tsx overlaps.
- Expo Go on Kelly's iPhone works through the tunnel: `Start Lets Finance.command` (double-click) installs
  `@expo/ngrok` if needed and runs `npx expo start --tunnel --clear`. School Wi-Fi blocks the LAN mode.
- GitHub (public): https://github.com/keborrayohernan-hub/lets-finance. Since 2026-12-01 the Desktop copy is a git
  repo linked to it (origin/main), and Kelly commits and pushes with GitHub Desktop (signed in as
  keborrayohernan-hub). Command-line git isn't installed; GitHub Desktop's bundled git is at
  /Applications/GitHub Desktop.app/Contents/Resources/app/git/bin/git (set GIT_EXEC_PATH to its
  libexec/git-core for fetch/push).
- Vercel project kelly-7eaf/lets-finance deploys from that repo on every push to main. `vercel.json` runs
  `npm ci` and `npx expo export --platform web` into `dist/` and rewrites every path to `/index.html`
  (single-page app). Live site: https://lets-finance-virid.vercel.app (phone frame at /phone.html). It opens
  without signing in; Vercel Authentication only protects preview deployments.

## Ideas discussed for adding AI (not built yet)
A budget explainer and chat on Budget; Advice cards driven by real spending; "Needs Attention" with
a reason; goal plans; "Ask about this" in Learn; tone set by the onboarding age. Include an
AI-generated label and an "educational guidance, not financial advice" note, with no product or
investment recommendations.
