import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from "@react-navigation/bottom-tabs";
import Ionicons from '@expo/vector-icons/Ionicons';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

import HomeScreen from "./screens/HomeScreen";
import NewsDetailsScreen from "./screens/NewsDetailsScreen";
import AboutScreen from "./screens/AboutScreen";

export default function App() {
  function HomeStack(){
    return(
       <Stack.Navigator 
        screenOptions={{
          headerShown: false
          }}
        >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Campus News' }}
        />
        <Stack.Screen
          name="NewsDetails"
          component={NewsDetailsScreen}
          options={{ title: 'News Details' }}
        />
      </Stack.Navigator>
    )
  }

  return (
    <NavigationContainer>
      <Tab.Navigator 
        screenOptions={({route}) => ({
          headerShown: false,

          tabBarIcon: ({focused, color, size}) => {
            let iconName;
            
            if(route.name === "HomeStack"){
              iconName = focused ? 'home' : 'home-outline';
            }else if (route.name === "About"){
              iconName = focused ? "information-circle" : "information-circle-outline";
            }

            return(
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },
          tabBarActiveTintColor: "#2196F3",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen
          name="HomeStack"
          component={HomeStack}
          options={{ title: 'Campus News' }}
        />

        <Tab.Screen
         name ="About"
         component={AboutScreen}
         options={{ title: 'About' }}
         />

      </Tab.Navigator>
     
      <StatusBar style="auto" />

    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
  },
});
