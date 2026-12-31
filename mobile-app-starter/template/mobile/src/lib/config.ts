// Single source of truth for where the app talks to the server.
// Local dev: set EXPO_PUBLIC_BACKEND_URL=http://localhost:3000 in mobile/.env
// Prod: your build sets it to the deployed backend URL.
const PRODUCTION_BACKEND_URL = "https://your-backend.example.com";

export const BACKEND_URL =
  process.env.EXPO_PUBLIC_BACKEND_URL || PRODUCTION_BACKEND_URL;
