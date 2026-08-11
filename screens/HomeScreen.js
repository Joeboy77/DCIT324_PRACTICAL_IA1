import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import NewsCard from '../components/NewsCard';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        setError('Unable to load news. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handlePostPress = (post) => {
    navigation.navigate('NewsDetails', { post });
  };

  const renderContent = () => {
    if (loading) {
      return (
        <View style={styles.messageBox}>
          <ActivityIndicator size="large" color="#2c3e50" />
          <Text style={styles.messageText}>Loading news...</Text>
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.messageBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      );
    }

    return (
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <NewsCard post={item} onPress={() => handlePostPress(item)} />
        )}
        contentContainerStyle={styles.listContent}
      />
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Campus News</Text>
      <Text style={styles.subtitle}>Latest posts from the campus news feed</Text>
      {renderContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f7f9fb',
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
    color: 'red',
  },
  subtitle: {
    fontSize: 14,
    color: '#4a4a4a',
    marginBottom: 12,
  },
  listContent: {
    paddingBottom: 16,
  },
  messageBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  messageText: {
    marginTop: 12,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#c0392b',
    textAlign: 'center',
  },
});