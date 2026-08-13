import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "./screens/HomeScreen";
import AboutScreen from "./screens/AboutScreen";
import DetailsScreen from "./screens/DetailsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetails"
        component={DetailsScreen}
        options={{ title: "News Details" }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{ tabBarIcon: ({ focused, size, color }) => (<Ionicons name={focused? "home" : "home-outline"} size={size} color={color} />), }}
        />
        <Tab.Screen name="About" component={AboutScreen} options={{tabBarIcon: ({ focused, size, color }) => (<Ionicons name={focused? "information-circle" : "information-circle-outline"} size={size} color={color} />),}} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
