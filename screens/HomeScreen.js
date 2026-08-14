import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((res) => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Unable to load news.\nPlease check your internet connection.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#1a73e8" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>CAMPUS NEWS</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate('NewsDetails', { post: item })}
            >
              <Text style={styles.buttonText}>Read More</Text>
            </TouchableOpacity>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  header: {
    fontSize: 22, fontWeight: 'bold', textAlign: 'center',
    backgroundColor: '#1a73e8', color: '#fff',
    paddingVertical: 16, letterSpacing: 1,
  },
  loadingText: { marginTop: 12, fontSize: 16, color: '#555' },
  errorText: { fontSize: 16, color: '#c0392b', textAlign: 'center', lineHeight: 24 },
  card: {
    backgroundColor: '#fff', marginHorizontal: 16, marginTop: 14,
    borderRadius: 8, padding: 16,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4,
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 6, textTransform: 'capitalize' },
  body: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 10 },
  button: { alignSelf: 'flex-end', backgroundColor: '#1a73e8', paddingHorizontal: 14, paddingVertical: 6, borderRadius: 4 },
  buttonText: { color: '#fff', fontSize: 13, fontWeight: '600' },
});
