import { Tabs } from "expo-router";
import { House, Info } from "lucide-react-native";
import { Platform, StyleSheet } from "react-native";

const colors = {
  accent: "#166534",
  background: "#FFFFFF",
  border: "#E7E5E4",
  muted: "#78716C",
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabBarItem,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarAccessibilityLabel: "Home tab",
          tabBarIcon: ({ color, size }) => (
            <House color={color} size={size} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarAccessibilityLabel: "About tab",
          tabBarIcon: ({ color, size }) => (
            <Info color={color} size={size} strokeWidth={2} />
          ),
        }}
      />
    </Tabs>
  );
}

// StyleSheet is used here for the visible, native tab bar treatment.
const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: Platform.OS === "ios" ? 88 : 70,
    paddingTop: 8,
    paddingBottom: Platform.OS === "ios" ? 22 : 9,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabBarItem: {
    paddingVertical: 2,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});
