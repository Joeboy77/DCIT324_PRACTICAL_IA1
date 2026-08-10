import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import AboutScreen from './screens/AboutScreen';
import { LanguageProvider } from './context/LanguageContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1d4ed8' }, headerTintColor: '#fff', headerBackTitle: 'Back' }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Campus News', headerBackTitle: 'Back' }} />
      <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'News Details', headerBackTitle: 'Back' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <NavigationContainer>
        <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#1d4ed8',
              tabBarInactiveTintColor: '#475569',
              tabBarStyle: { backgroundColor: '#fff', height: 60, paddingBottom: 6 },
            }}
          >
            <Tab.Screen name="HomeTab" component={HomeStack} options={{ title: 'Home', tabBarLabel: 'Home' }} />
            <Tab.Screen name="About" component={AboutScreen} options={{ title: 'About', tabBarLabel: 'About' }} />
          </Tab.Navigator>
      </NavigationContainer>
    </LanguageProvider>
  );
}
