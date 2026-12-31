import { useEffect } from "react";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { initAuth } from "@/lib/authClient";

// Root layout: providers + the navigation stack. expo-router turns every file in
// src/app/ into a route; this file wraps them all.
export default function RootLayout() {
  useEffect(() => {
    // Load any stored session token before the first protected request.
    initAuth();
  }, []);

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
