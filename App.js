import { StyleSheet, View, Text, Button, Alert } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import StackNavigator from "./navigation/StackNavigator.js";
import TabNavigator from "./navigation/TabNavigator.js";

export default function App(){
  return(
  <NavigationContainer>
    <StackNavigator/>
  </NavigationContainer>
  
  )
}


const styles = StyleSheet.create({
  container : {
    flex: 1,
    backgroundColor: '#008000',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    color: '#FFFFFF'
  },
});