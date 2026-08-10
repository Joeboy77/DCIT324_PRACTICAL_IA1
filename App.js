import { StatusBar } from "expo-status-bar";
import HomeScreen from "./screens/HomeScreen";
import DetailsScreen from "./screens/DetailsScreen";
import {
  createBottomTabNavigator,
  createBottomTabScreen,
} from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createStaticNavigation } from "@react-navigation/native";
import AboutScreen from "./screens/AboutScreen";

const Tab = createBottomTabNavigator({
  screens: {
    Home: createBottomTabScreen({
      screen: HomeScreen,
      options: {
        title: "Home",
      },
    }),
    Saved: createBottomTabScreen({
      screen: AboutScreen,
      options: {
        title: "About",
      },
    }),
  },
});
const RootStack = createNativeStackNavigator({
  screens: {
    HomeTab: {
      screen: Tab,
      options: {
        title: "Overview",
        headerShown: false,
      },
    },
    Details: {
      screen: DetailsScreen,
      options: {
        title: "News Details"
      }
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return (
    <>
      <Navigation />
      <StatusBar style="auto" />
    </>
  );
}
