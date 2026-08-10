import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/Home';
import DetailsScreen from './screens/DetailsScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack Navigator: Home -> Details
function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#0066cc' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen 
        name="HomeScreen" 
        component={HomeScreen} 
        options={{ title: 'Campus News', headerShown: false }} 
      />
      <Stack.Screen 
        name="NewsDetails" 
        component={DetailsScreen} 
        options={{ title: 'News Details' }} 
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: '#0066cc',
          tabBarInactiveTintColor: '#64748b',
        }}
      >
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen 
          name="About" 
          component={AboutScreen} 
          options={{ 
            headerShown: true, 
            title: 'About',
            headerStyle: { backgroundColor: '#0066cc' },
            headerTintColor: '#ffffff',
          }} 
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}