import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import AboutScreen from './screens/AboutScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{
      headerStyle: { backgroundColor: '#1E88E5' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: '600' },
    }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Campus News' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'News Details' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarActiveTintColor: '#1E88E5',
          tabBarInactiveTintColor: '#666',
          tabBarStyle: { paddingVertical: 6, height: 60 },
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'HomeTab') {
              return <Ionicons name="home-outline" size={size} color={color} />;
            }
            if (route.name === 'About') {
              return <Ionicons name="information-circle-outline" size={size} color={color} />;
            }
            return null;
          },
        })}
      >
        <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home' }} />
        <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
      </Tab.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({});
