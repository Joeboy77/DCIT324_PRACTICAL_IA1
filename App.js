import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Home from './screens/Home';
import NewsDetails from './screens/NewsDetails';
import Tab from './navigation/Tab';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={Tab}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="NewsDetails"
          component={NewsDetails}
          options={{ title: 'News Details' }}
        />
      </Stack.Navigator>

      <StatusBar style="auto" />
    </NavigationContainer>
  );
}