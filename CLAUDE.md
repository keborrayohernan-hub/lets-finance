# Let's Finance — project notes for Claude Code

Expo (React Native) app built from the Figma file "FINAL SCREENS (WITH FRAMES)" (page "Redo of Screens",
file key n2JmSgwrHNPtSiII4X3ABg). It replaced an earlier copy, "Adding AI" (jOyFFWL8e1e1Tbj9wYJZPB); the frame
ids are the same in both files. A budgeting and money-education app for teens and young adults.
The owner (Kelly) is a designer and new to the terminal: explain steps plainly and run commands for her.

## Stack
- Expo SDK 54, expo-router 6 (file-based routes in `app/`), TypeScript, react-native-svg.
- No UI library: styles use the design tokens in `src/theme.ts` (colors, radii, Figma text styles).
- Final-screens style: background `#FAFAFC`; cards, rows and tiles are white with a 1 pt `#D1D5DB` outline
  (`outlinedCard` in `src/theme.ts`); the balance card is `#46A7B9` with a VISA logo; Budget colors each group
  (Needs `#A0D2DB`/`#6BB9C7`, Savings `#46A7B9`, Wants `#2A646F`). Grey fill stays on secondary buttons,
  the Articles/Financial Terms switch and the Weekly Tips row.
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
- This folder (~/Desktop/Final Let's Finance App) is the final copy of the project, copied on 2026-12-01
  from ~/Downloads/lets-finance (without node_modules, .expo, dist, .claude). Kelly wants it uploaded to
  GitHub and deployed to Vercel.
- Expo Go on Kelly's iPhone works through the tunnel: `Start Lets Finance.command` (double-click) installs
  `@expo/ngrok` if needed and runs `npx expo start --tunnel --clear`. School Wi-Fi blocks the LAN mode.
- GitHub (public): https://github.com/keborrayohernan-hub/lets-finance. Since 2026-12-01 this folder is a git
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
