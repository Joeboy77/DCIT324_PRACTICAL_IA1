import { useState, useEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet, ActivityIndicator } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2E5AAC" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorTitle}>Unable to load news.</Text>
        <Text style={styles.errorText}>Please check your internet connection.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CAMPUS NEWS</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body} numberOfLines={2}>
              {item.body}
            </Text>
            <Pressable
              onPress={() =>
                navigation.navigate('Details', {
                  id: item.id,
                  title: item.title,
                  body: item.body,
                })
              }
            >
              <Text style={styles.readMore}>Read More</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#2E5AAC',
    color: '#fff',
    textAlign: 'center',
  },
  listContent: { padding: 12 },
  card: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 14,
    marginBottom: 12,
    backgroundColor: '#f9f9f9',
  },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  body: { fontSize: 14, color: '#444', marginBottom: 8 },
  readMore: { color: '#2E5AAC', fontWeight: '600' },
  loadingText: { marginTop: 10, fontSize: 16, color: '#555' },
  errorTitle: { fontSize: 16, fontWeight: 'bold', color: '#B00020', marginBottom: 6 },
  errorText: { fontSize: 14, color: '#555', textAlign: 'center' },
});