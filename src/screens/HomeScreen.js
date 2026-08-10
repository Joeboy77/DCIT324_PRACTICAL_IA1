import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import NewsCard from '../components/NewsCard';

const HomeScreen = ({ navigation }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts'
      );

      if (!response.ok) {
        throw new Error('Failed to fetch news');
      }

      const data = await response.json();

      setPosts(data);
    } catch (err) {
      setError('Unable to load news. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderNewsItem = ({ item }) => (
    <NewsCard
      post={item}
      onPress={() =>
        navigation.navigate('NewsDetails', {
          post: item,
        })
      }
    />
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />

        <Text style={styles.loadingText}>
          Loading campus news...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {error}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>
          Campus News
        </Text>

        <Text style={styles.subtitle}>
          Latest news and updates
        </Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderNewsItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },

  header: {
    padding: 20,
    paddingTop: 25,
    backgroundColor: '#007AFF',
  },

  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  subtitle: {
    fontSize: 15,
    color: '#e6f0ff',
    marginTop: 5,
  },

  list: {
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#555555',
  },

  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
});

export default HomeScreen;