import { useEffect, useState } from "react";
import {
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export default function HomeScreen({ navigation }) {
  const [news, setNews] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchNews() {
      try {
        setIsLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          setError(response.status);
          return;
        }
        const data = await response.json();
        setNews(data);
      } catch (error) {
        if (error.name === "AbortError") return;
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchNews();

    return () => controller.abort();
  }, []);

  if (isLoading) return <ActivityIndicator />;

  if (error) {
    return <Text>Error {error}</Text>;
  }
  return (
    <View style={{ flex: 1, margin: 30 }}>
      <Text style={{ textAlign: "center" }}>CAMPUS NEWS</Text>

      <FlatList
        data={news}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate("Detail", { news: item })}
          >
            <Text>{item.title}</Text>
            <Text>{item.body}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}