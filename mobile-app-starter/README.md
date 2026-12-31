# Mobile App Starter (Expo + Bun/Hono)

A Granular **creator resource** by [@buildwithomar](https://github.com/buildwithomar).

A cross-platform **iOS + Android build starter**: an Expo SDK 54 / React Native app plus a
**Bun + Hono + Prisma** backend, already wired for email-OTP auth, styling, state, purchases,
and a store build pipeline. It captures the **architecture, stack, and conventions** so a new
app is building features in minutes — **no design work, no product logic, no secrets**. This is
a *build starter*, not a UI kit.

## What's in this resource

| File | Purpose |
|------|---------|
| `manifest.json` | Library metadata (id, tags, tile, summary). |
| `RESOURCE.md` | The binding contract an agent follows when building on this starter. |
| `NEW-APP-CHECKLIST.md` | Step-by-step "clone → rename → ship" list for a fresh app. |
| `template/` | The files copied into a project when the resource is installed. |
| `template/mobile/` | Expo / React Native skeleton (`config`, `api`, `authClient`, `store`, routes). |
| `template/backend/` | Hono API skeleton (health, sample route, CORS, `strict:false`). |

## The stack

- **Mobile:** Expo SDK 54, React Native 0.81, expo-router 6, NativeWind 4, Zustand 5,
  Better Auth (email OTP), RevenueCat. Package manager **bun**; native builds via **EAS**.
- **Backend:** Bun + Hono 4, Prisma 5 over SQLite, Better Auth (server), Zod validation.

## The conventions it enforces

- Imports use the `@/` alias; a screen = a file in `src/app/`.
- All server state routes through `src/lib/config.ts → BACKEND_URL` — never a hardcoded URL.
- Backend features = a router file mounted under `/api/<feature>`.
- Auth is Better Auth email OTP with a dual-mode session (cookie **or** `Bearer` token).
- Hono runs `{ strict: false }` so trailing-slash reads don't silently 404.

## Secrets

Never commit API keys. This starter references secrets by **env-var name only** — values live
in a vault / EAS secrets / host env, outside the repo.

## License

MIT — see [LICENSE](LICENSE).
