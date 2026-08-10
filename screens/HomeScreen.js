import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { useState, useEffect } from "react";
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigation = useNavigation();

  const fetchData = async () => {
    setIsLoading(true);
    setData(null);
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!res.ok) throw new Error(`Error: ${res.status}`);
      const data = await res.json();
      setData(data);
      setIsLoading(false);
    } catch (e) {
      console.error(e);
      setError(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" animating={isLoading} />
        <Text>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>Error loading news: {error?.message}</Text>
      </View>
    );
  }

  if (!isLoading && data && data.length === 0) {
    return (
      <View style={styles.container}>
        <Text> No posts found</Text>
      </View>
    );
  }
  return (
    <>
      <View style={styles.container}>
        <Text style={styles.header}>News List</Text>
      
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.container}
            // This is an anti pattern but whatever...
            onPress={() => navigation.navigate("Details", { item })}
          >
            <Text style={styles.header}>{item.title}</Text>
            <Text>{item.body}</Text>
          </TouchableOpacity>
        )}
      />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 10,
    color: "#0000ff",
  },
});
