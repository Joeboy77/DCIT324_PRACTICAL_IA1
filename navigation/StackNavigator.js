import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator.js';
import NewsDetails from '../screens/NewsDetailsScreen.js';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="NewsDetails"
        component={NewsDetails}
        options={({ route }) => ({
          title: route.params?.title || 'Article Details',
          headerTitleStyle: { textTransform: 'capitalize' },
        })}
      />
    </Stack.Navigator>
  );
}