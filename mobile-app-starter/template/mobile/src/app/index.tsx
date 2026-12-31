import { View, Text, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cn } from "@/lib/cn";

// Entry screen (route "/"). Styling is NativeWind className; cn() merges classes.
export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-black">
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-2xl font-bold text-black dark:text-white">
          Your app starts here
        </Text>
        <Text className="mt-2 text-center text-base text-neutral-500">
          Edit src/app/index.tsx, or add a file in src/app/ to create a new route.
        </Text>
        <Pressable
          className={cn(
            "mt-8 rounded-2xl bg-black px-6 py-3 active:opacity-80",
            "dark:bg-white"
          )}
        >
          <Text className="font-semibold text-white dark:text-black">
            Get started
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}
