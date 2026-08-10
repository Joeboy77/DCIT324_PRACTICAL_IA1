// screens/HomeScreen.js
import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchPosts = useCallback(() => {
    setLoading(true);
    setError(false);

    fetch(API_URL)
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
      .catch(() => {
        // Handles a failed network request
        setError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handlePress = (item) => {
    // Pass the selected post's data to the Details screen as navigation parameters
    navigation.navigate('NewsDetails', {
      postId: item.id,
      title: item.title,
      body: item.body,
    });
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>[ {item.title} ]</Text>
      <Text style={styles.cardSnippet} numberOfLines={2}>
        {item.body}
      </Text>
      <TouchableOpacity onPress={() => handlePress(item)}>
        <Text style={styles.readMore}>Read More</Text>
      </TouchableOpacity>
    </View>
  );

  // Loading state
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#333" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Unable to load news.</Text>
        <Text style={styles.errorSubtitle}>
          Please check your internet connection.
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPosts}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}> NEWS DETAILS</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingHorizontal: 16 },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 16,
  },
  list: { paddingBottom: 24 },
  card: {
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  cardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6 },
  cardSnippet: { fontSize: 13, color: '#555', marginBottom: 10 },
  readMore: { fontSize: 13, fontWeight: '600', color: '#2b6cb0' },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  loadingText: { marginTop: 10, fontSize: 14, color: '#555' },
  errorTitle: { fontSize: 16, fontWeight: '600', marginBottom: 6, textAlign: 'center' },
  errorSubtitle: { fontSize: 13, color: '#666', textAlign: 'center', marginBottom: 16 },
  retryButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  retryButtonText: { color: '#fff', fontWeight: '600' },
});