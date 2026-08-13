import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "./HomeScreen";
import NewsDetailsScreen from "./NewsDetailsScreen";
import AboutScreen from "./AboutScreen";

const HomeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigator: Home -> News Details
function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="NewsDetails"
        component={NewsDetailsScreen}
        options={{ title: "News Details" }}
      />
    </HomeStack.Navigator>
  );
}

// Bottom Tab Navigator: Home (stack) + About
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="HomeTab" component={HomeStackScreen} options={{ title: "Home" }} />
        <Tab.Screen name="AboutTab" component={AboutScreen} options={{ title: "About" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
