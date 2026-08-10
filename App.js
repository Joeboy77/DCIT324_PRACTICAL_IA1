import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Import screens
import HomeScreen from './screens/HomeScreen';
import NewsDetailsScreen from './screens/NewsDetailsScreen';
import AboutScreen from './screens/AboutScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Stack Navigator for Home tab (with UNIQUE names)
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="HomeFeed"        // ← CHANGED: Unique name
        component={HomeScreen} 
        options={{ title: 'Campus News' }}
      />
      <Stack.Screen 
        name="NewsDetails" 
        component={NewsDetailsScreen} 
        options={{ title: 'News Details' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen 
            name="Home" 
            component={HomeStack} 
            options={{ title: 'Home' }}
          />
          <Tab.Screen 
            name="About" 
            component={AboutScreen} 
            options={{ title: 'About' }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}