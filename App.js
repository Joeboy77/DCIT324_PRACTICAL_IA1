import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Unable to load news");
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load news. Please check your internet connection.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>CAMPUS NEWS</Text>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.body} numberOfLines={2}>
              {item.body}
            </Text>

            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("NewsDetails", { post: item })}
            >
              <Text style={styles.buttonText}>Read More</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.heading}>NEWS DETAILS</Text>

      <Text style={styles.detailLabel}>Title:</Text>
      <Text style={styles.detailTitle}>{post.title}</Text>

      <Text style={styles.postId}>Post ID: {post.id}</Text>

      <Text style={styles.detailBody}>{post.body}</Text>
    </View>
  );
}

function AboutScreen() {
  return (
    <View style={styles.aboutContainer}>
      <Text style={styles.heading}>ABOUT</Text>

      <Text style={styles.aboutTitle}>Campus News</Text>
      <Text style={styles.aboutText}>DCIT 324</Text>
      <Text style={styles.aboutText}>Mobile Application Development</Text>

      <Text style={styles.aboutText}>Developed by:</Text>
      <Text style={styles.aboutName}>Eric Letsa</Text>

      <Text style={styles.aboutText}>Student ID:</Text>
      <Text style={styles.aboutName}>11352899</Text>
    </View>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ title: "Campus News" }}
      />

      <Stack.Screen
        name="NewsDetails"
        component={DetailsScreen}
        options={{ title: "News Details" }}
      />
    </Stack.Navigator>
  );
}

function Tabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{ headerShown: false }}
      />

      <Tab.Screen
        name="About"
        component={AboutScreen}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tabs />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f5f5f5",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    backgroundColor: "white",
    padding: 15,
    marginBottom: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textTransform: "capitalize",
  },

  body: {
    fontSize: 14,
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 5,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  loadingText: {
    marginTop: 10,
  },

  errorText: {
    color: "red",
    textAlign: "center",
    fontSize: 16,
  },

  detailsContainer: {
    flex: 1,
    padding: 20,
  },

  detailLabel: {
    fontWeight: "bold",
    fontSize: 16,
  },

  detailTitle: {
    fontSize: 20,
    marginVertical: 10,
    textTransform: "capitalize",
  },

  postId: {
    fontWeight: "bold",
    marginBottom: 20,
  },

  detailBody: {
    fontSize: 16,
    lineHeight: 24,
  },

  aboutContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  aboutTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  aboutText: {
    fontSize: 16,
    marginTop: 8,
    textAlign: "center",
  },

  aboutName: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 5,
  },
});