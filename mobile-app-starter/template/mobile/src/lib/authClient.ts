import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";
import { BACKEND_URL } from "./config";

// Email-OTP sign-in with token stored in SecureStore (AsyncStorage fallback on web).
// The token is sent as `Authorization: Bearer <token>` on protected requests.
const AUTH_BASE_URL = `${BACKEND_URL}/api/auth`;
const SESSION_KEY = "app_session_token";

const storage = {
  async get(key: string) {
    if (Platform.OS === "web") return AsyncStorage.getItem(key);
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return AsyncStorage.getItem(key);
    }
  },
  async set(key: string, value: string) {
    if (Platform.OS === "web") return AsyncStorage.setItem(key, value);
    try {
      await SecureStore.setItemAsync(key, value);
    } catch {
      await AsyncStorage.setItem(key, value);
    }
  },
  async remove(key: string) {
    if (Platform.OS === "web") return AsyncStorage.removeItem(key);
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      await AsyncStorage.removeItem(key);
    }
  },
};

let sessionToken: string | null = null;

export async function initAuth(): Promise<string | null> {
  sessionToken = await storage.get(SESSION_KEY);
  return sessionToken;
}

export function getAuthHeaders(): Record<string, string> {
  return sessionToken ? { Authorization: `Bearer ${sessionToken}` } : {};
}

export async function sendOTP(email: string) {
  const res = await fetch(`${AUTH_BASE_URL}/email-otp/send-verification-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, type: "sign-in" }),
  });
  return { success: res.ok };
}

export async function verifyOTP(email: string, otp: string) {
  const res = await fetch(`${AUTH_BASE_URL}/sign-in/email-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, otp }),
  });
  const data = await res.json().catch(() => ({}));
  const token = data?.session?.token ?? data?.token;
  if (!res.ok || !token) {
    return { success: false, error: data?.error?.message ?? "Invalid code" };
  }
  sessionToken = token;
  await storage.set(SESSION_KEY, token);
  return { success: true, user: data.user };
}

export async function signOut() {
  sessionToken = null;
  await storage.remove(SESSION_KEY);
}
