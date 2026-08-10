import React, { useState, useEffect } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('https://jsonplaceholder.typicode.com/posts');

      if (!response.ok) {
        throw new Error('Unable to load the news.');
      }

      const data = await response.json();
      setPosts(data);
    } catch (error) {
      setError(`Unable to Load the News. Please check your internet connection or try again later. \nError: ${error.message}`);
    } finally {
      setLoading(false);
    }
  }

  function openPost(post) {
    navigation.navigate('Details', { post: post });
  }

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f4f4f4',
    },
    list: {
      padding: 16,
    },
    card: {
      backgroundColor: 'white',
      padding: 16,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: '#dddddd',
      borderRadius: 8,
    },
    title: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 8,
    },
    body: {
      fontSize: 14,
      marginBottom: 12,
    },
    readMoreButton: {
      alignSelf: 'flex-start',
      paddingVertical: 8,
      paddingHorizontal: 12,
      backgroundColor: '#222222',
      borderRadius: 5,
    },
    readMoreText: {
      color: 'white',
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    },
    message: {
      marginTop: 10,
    },
    error: {
      textAlign: 'center',
      marginBottom: 10,
    },
    retryButton: {
      backgroundColor: '#222222',
      paddingVertical: 10,
      paddingHorizontal: 16,
      borderRadius: 5,
    },
    retryText: {
      color: 'white',
    },
  });

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.message}>Loading News...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable onPress={fetchPosts} style={styles.retryButton}>
          <Text style={styles.retryText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
            <Pressable
              style={styles.readMoreButton}
              onPress={() => openPost(item)}
            >
              <Text style={styles.readMoreText}>Read More</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}