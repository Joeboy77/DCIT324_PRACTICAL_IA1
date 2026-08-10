import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('Network response failed');
      }
      const data = await response.json();
      setPosts(data.slice(0, 20)); // Limit to first 20 for optimal performance
    } catch (err) {
      setError('Unable to load news. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Fetching campus updates...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPosts}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>ARTICLE #{item.id}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('NewsDetails', { post: item })}
        activeOpacity={0.7}
      >
        <Text style={styles.buttonText}>Read Full Article →</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  listContainer: { padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 12, fontSize: 15, color: '#555', fontWeight: '500' },
  errorText: { fontSize: 15, color: '#d9534f', textAlign: 'center', marginBottom: 16, lineHeight: 22 },
  retryButton: { backgroundColor: '#0066cc', paddingVertical: 10, paddingHorizontal: 20, borderRadius: 6 },
  retryButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 18, 
    borderRadius: 10, 
    marginBottom: 14, 
    borderLeftWidth: 4,
    borderLeftColor: '#0066cc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3 
  },
  badge: { 
    alignSelf: 'flex-start', 
    backgroundColor: '#e6f0fa', 
    paddingHorizontal: 8, 
    paddingVertical: 3, 
    borderRadius: 4, 
    marginBottom: 8 
  },
  badgeText: { fontSize: 11, fontWeight: 'bold', color: '#0066cc' },
  title: { fontSize: 17, fontWeight: '700', textTransform: 'capitalize', marginBottom: 8, color: '#1a1a1a', lineHeight: 22 },
  body: { fontSize: 14, color: '#555', marginBottom: 14, lineHeight: 20 },
  button: { alignSelf: 'flex-start' },
  buttonText: { color: '#0066cc', fontWeight: '700', fontSize: 14 }
});