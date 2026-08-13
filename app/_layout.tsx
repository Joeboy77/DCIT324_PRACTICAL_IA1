import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function RootLayout() {
  return (
    <>
      <Stack
        screenOptions={{
          headerTintColor: "#1e293b",
          headerTitleStyle: { fontWeight: "700" },
          headerTitleAlign: "center",
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="details/[id]" options={{ title: "News Details" }} />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}
