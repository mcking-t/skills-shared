# Mobile App Starter (Expo + Bun/Hono)

A cross-platform (iOS + Android) mobile app starter, derived from the Brain Fam
codebase. It captures the **architecture, stack, conventions, and setup** so a new
app can be stood up and building features in minutes — no design work included, no
product logic assumed. This is a *build starter*, not a UI kit.

> This file is a **binding contract**. Any app built on this starter in this project
> MUST follow the conventions and wiring described here. When something below no
> longer matches reality, update this file in the same change.

---

## What you get

Two apps that talk to each other over HTTP:

| Folder      | What it is                                    | Runtime |
|-------------|-----------------------------------------------|---------|
| `mobile/`   | The phone app (Expo / React Native)           | Expo    |
| `backend/`  | Your own API server (accounts, data, sync)    | Bun     |

You own both. The app ships to the Apple App Store and Google Play; the backend
deploys to any container host (Brain Fam uses Railway).

---

## Stack (authoritative — pin to these)

**Mobile (`mobile/package.json` is the source of truth, not the docs):**
- Expo SDK **54**, React Native **0.81.5**, React **19.1.0**
- **expo-router 6** — file-based navigation (`src/app/**`), `typedRoutes` on
- **NativeWind 4** + Tailwind 3 — styling via `className` (no StyleSheet churn)
- **Zustand 5** — app state (`src/lib/store.ts`)
- **Better Auth** (`@better-auth/expo`) — email OTP sign-in
- **react-native-purchases 9** (RevenueCat) — in-app purchases / paywall
- **Reanimated 4**, **lucide-react-native**, **expo-linear-gradient** — motion/UI
- Package manager: **bun**. Native builds via **EAS**.

**Backend (`backend/package.json`):**
- **Bun** runtime, **Hono 4** web framework
- **Prisma 5** ORM over **SQLite** (single file DB; put it on a persistent volume in prod)
- **Better Auth** (server) — issues sessions/tokens
- **Zod 4** for validation

---

## Repo layout & conventions

```
mobile/
  src/
    app/            # expo-router screens — each file is a route
      _layout.tsx   # root layout / providers
      index.tsx     # entry route
    components/      # reusable UI
    lib/
      config.ts     # resolves BACKEND_URL
      authClient.ts # sign-in + token storage (SecureStore)
      store.ts      # zustand store
      api.ts        # authed fetch helpers
  app.json          # Expo config (name, bundle id, scheme, version)
  eas.json          # build + submit profiles
backend/
  src/
    index.ts        # Hono app: CORS, auth middleware, route mounting
    auth.ts         # Better Auth config
    routes/*        # one router per feature, mounted under /api/*
    prisma.ts       # Prisma client
  prisma/schema.prisma
```

**Rules that keep a new app consistent:**
1. **Imports use the `@/` alias** → `@/lib/store`, `@/components/...` (maps to `mobile/src/*`). Never deep relative paths across folders.
2. **A screen = a file in `src/app/`.** Add a route by adding a file. Don't hand-roll a navigator.
3. **Style with `className`** (NativeWind). Use the `cn()` helper (`src/lib/cn.ts`) to merge conditional classes.
4. **All server state goes through `src/lib/config.ts` → `BACKEND_URL`.** Never hardcode a server URL in a screen.
5. **Backend features = a router file in `backend/src/routes/`,** mounted in `index.ts` under `/api/<feature>`.

---

## The wiring contracts (don't break these)

**Backend URL resolution** (`mobile/src/lib/config.ts`): reads
`EXPO_PUBLIC_BACKEND_URL` (env), falls back to a hardcoded production URL. Local dev
points it at `http://localhost:3000`.

**Auth = Better Auth email OTP, dual-mode session:**
- Sign-in flow: `POST /api/auth/email-otp/send-verification-otp` → user gets a code →
  `POST /api/auth/sign-in/email-otp` returns a session `token`.
- The app stores the token in **SecureStore** (AsyncStorage fallback on web) and sends
  it as `Authorization: Bearer <token>` on every protected request.
- The server accepts **either** a cookie session **or** the Bearer token (see
  `familyAuthMiddleware` in `backend/src/index.ts`). Keep both paths — mobile relies on Bearer.

**Hono must run `{ strict: false }`.** The app calls some routes with a trailing
slash (e.g. `GET /api/<feature>/`). In strict mode Hono 404s those — which silently
breaks reads while writes still work. This bit Brain Fam hard. Leave strict off.

**One account = one user row.** `User.email` is unique; sign-in with the same email on
any device returns the same account and its data.

---

## Getting a NEW app running (first run)

Prereqs installed once on the machine: **bun**, **Xcode + CocoaPods** (iOS),
**Android Studio** (Android), and the **EAS CLI** (`bunx eas`).

1. **Backend:** `cd backend && bun install && bun run dev`
   → serves `http://localhost:3000`. In dev, OTP codes print to the console (no email
   provider needed).
2. **Mobile env:** set `EXPO_PUBLIC_BACKEND_URL=http://localhost:3000` in `mobile/.env`.
3. **Mobile:** `cd mobile && bun install`, then
   `LANG=en_US.UTF-8 bunx expo run:ios` (or `run:android`). First iOS run generates the
   native project + pods.

See `NEW-APP-CHECKLIST.md` in this folder for the full "clone → rename → ship" steps.

---

## Building & publishing

- **Dev/preview builds:** `bunx eas build --profile development` (internal distribution).
- **Store builds:** `bunx eas build --profile production --platform ios` (and/or `android`).
- **Submit:** `bunx eas submit --profile production --platform ios` → TestFlight → App Store.
- Store identity lives in `mobile/app.json` (`ios.bundleIdentifier`, `version`,
  `buildNumber`) and `mobile/eas.json` (`submit.production.ios.ascAppId` etc.).

---

## Secrets — non-negotiable

- **Never commit API keys.** Brain Fam's `eas.json` / `.env` shipped real keys in
  plaintext — treat that as a bug to fix, not a pattern to copy.
- Secrets belong in **Granular's Vault** (for local sessions) and **EAS secrets** /
  the host's env (for builds/prod). Reference them by env-var **name** only.
- Env-var names this starter expects (values set outside the repo):
  `EXPO_PUBLIC_BACKEND_URL`, `BETTER_AUTH_SECRET`,
  `EXPO_PUBLIC_REVENUECAT_APPLE_KEY`, `EXPO_PUBLIC_REVENUECAT_GOOGLE_KEY`,
  plus any AI/provider keys the app actually uses.

---

## Known landmines (inherited — clean these in a fresh app)

- **`@vibecodeapp/*` packages** (metro transformer on mobile; proxy/email SDK on
  backend) are legacy platform coupling. Replace `@vibecodeapp/backend-sdk` email with
  a real provider (Resend/SES) and drop the proxy for a clean, ownable starter.
- **`backend/src/patch-db.ts`**: deletes all rows when `ENVIRONMENT=production` **and**
  `DATABASE_FILE` are both set. Never set that combination in prod.
- **CORS allowlist** in `backend/src/index.ts` still permits `*.vibecode.run`. Tighten
  it to your own origins.
