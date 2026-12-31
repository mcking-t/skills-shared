# New App Checklist

Step-by-step to spin up a fresh app from the **Mobile App Starter**. Follow top to
bottom. Every step is safe to hand to an agent. See `RESOURCE.md` for the why.

## 0. Prereqs (once per machine)
- [ ] `bun` installed
- [ ] Xcode + CocoaPods (for iOS), Android Studio (for Android)
- [ ] EAS CLI available via `bunx eas` and logged in (`bunx eas login`)
- [ ] An Apple Developer account (iOS) and/or Google Play Console account (Android)

## 1. Clone & rename
- [ ] Copy `mobile/` and `backend/` into the new project folder
- [ ] `mobile/app.json`: set `name`, `slug`, `scheme`, a **new** `ios.bundleIdentifier`
      and Android package, reset `version` to `1.0.0` and `buildNumber`/`versionCode` to `1`
- [ ] `mobile/package.json` + `backend/package.json`: set a real `name`
- [ ] Search-and-replace leftover product names (e.g. `brainfam`, `Brain Fam`)

## 2. De-couple from the old platform (clean ownership)
- [ ] Remove `@vibecodeapp/*` deps (mobile metro transformer; backend proxy/email SDK)
- [ ] Replace Better Auth email sending with a real provider (Resend/SES) or console-log in dev
- [ ] Tighten the CORS allowlist in `backend/src/index.ts` to your own origins

## 3. Secrets (Vault / EAS — never in files)
- [ ] Put every key in Granular's Vault (local) and EAS secrets (builds)
- [ ] Set `BETTER_AUTH_SECRET` on the backend host
- [ ] Set RevenueCat keys **only if** using in-app purchases; otherwise remove RevenueCat
- [ ] Confirm no real keys are committed in `.env` / `eas.json`

## 4. Run locally
- [ ] `cd backend && bun install && bun run dev` → `http://localhost:3000`
- [ ] `mobile/.env`: `EXPO_PUBLIC_BACKEND_URL=http://localhost:3000`
- [ ] `cd mobile && bun install`
- [ ] `LANG=en_US.UTF-8 bunx expo run:ios` (and/or `run:android`)
- [ ] Verify: app launches, sign-in OTP prints to backend console, sign-in succeeds

## 5. Database
- [ ] Edit `backend/prisma/schema.prisma` for your data model
- [ ] `cd backend && bunx prisma migrate dev`
- [ ] In prod, point `DATABASE_URL` at a file on a **persistent volume**

## 6. Deploy the backend
- [ ] Deploy `backend/` to your host (container / Railway / etc.)
- [ ] Set prod env vars (secret **names** only in config; values in host env)
- [ ] Point the app's production `EXPO_PUBLIC_BACKEND_URL` at the deployed URL

## 7. First store build
- [ ] `bunx eas build --profile development` → smoke test on device/simulator
- [ ] `bunx eas build --profile production --platform ios`
- [ ] `bunx eas submit --profile production --platform ios` → TestFlight
- [ ] Repeat with `--platform android` when ready for Google Play

## 8. You're building
- [ ] Add a screen: new file in `mobile/src/app/`
- [ ] Add an API: new router in `backend/src/routes/`, mount under `/api/<feature>` in `index.ts`
- [ ] Style with `className` + `cn()`; state via the Zustand store
