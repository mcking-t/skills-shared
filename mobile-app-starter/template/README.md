# Template skeleton

Minimal, clean, **de-Vibecoded** starter files that encode the contracts in
`../RESOURCE.md`. These are reference files to copy into a fresh Expo + Bun/Hono
project — not a full app. Pin dependency versions to the ones listed in `RESOURCE.md`.

```
template/
  backend/
    package.json
    src/
      index.ts          # Hono app: strict:false, CORS, health, /api/sample
      routes/sample.ts  # example feature router
  mobile/
    src/
      lib/
        config.ts       # BACKEND_URL resolver
        cn.ts           # className merge helper
        api.ts          # authed fetch wrapper
        authClient.ts   # email-OTP sign-in + token storage
        store.ts        # zustand app store
      app/
        _layout.tsx     # root route layout
        index.tsx       # entry screen
```

**Quick start**
1. Backend: drop `backend/` in place, `bun install`, `bun run dev` (serves `:3000`).
2. Mobile: create an Expo Router app, add the deps from `RESOURCE.md`, copy `mobile/src/*`
   over, set `EXPO_PUBLIC_BACKEND_URL=http://localhost:3000` in `.env`, then
   `bunx expo run:ios`.

No product logic, no secrets, no platform coupling. Build from here.
