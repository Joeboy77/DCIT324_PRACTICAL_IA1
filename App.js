import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import StackNavigation from './navigation/StackNavigation';
import AboutScreen from './screens/AboutScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <NavigationContainer>
          <Tab.Navigator
            screenOptions={{
              headerShown: false,
              tabBarActiveTintColor: '#1e3a8a',
              tabBarInactiveTintColor: '#94a3b8',
              tabBarStyle: {
                backgroundColor: '#ffffff',
                borderTopColor: '#e2e8f0',
                height: 60,
                paddingBottom: 8,
                paddingTop: 8,
              },
              tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: '600',
              },
            }}
          >
            <Tab.Screen
              name="HomeTab"
              component={StackNavigation}
              options={{
                tabBarLabel: 'Home',
                tabBarIcon: ({ focused }) => (
                  <Text style={{ fontSize: 20 }}>📰</Text>
                ),
              }}
            />
            <Tab.Screen
              name="AboutTab"
              component={AboutScreen}
              options={{
                tabBarLabel: 'About',
                headerShown: false,
                tabBarIcon: ({ focused }) => (
                  <Text style={{ fontSize: 20 }}>ℹ️</Text>
                ),
              }}
            />
          </Tab.Navigator>
        </NavigationContainer>
        <StatusBar style="auto" />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
});
