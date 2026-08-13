
//HOME
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { getPosts } from '../api/api';
const Home = ({ navigation }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getPosts();
      setPosts(data.slice(0, 12));
    } catch (err) {
      setError(err.message ?? 'Failed to load posts.');
    } finally {
      setLoading(false);
    }
  };

  const handleReadMore = (post) => {
    const parentNav = navigation.getParent?.();
    if (parentNav) {
      parentNav.navigate('NewsDetails', { post });
    } else {
      navigation.navigate('NewsDetails', { post });
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postBody}>{item.body}</Text>
      <Pressable onPress={() => handleReadMore(item)}>
        <Text style={styles.readMore}>Read more</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Campus News</Text>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0a84ff" />
          <Text style={styles.statusText}>Loading posts...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>Unable to load posts.</Text>
          <Text style={styles.errorDetails}>{error}</Text>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={() => (
            <View style={styles.center}>
              <Text style={styles.statusText}>No posts available.</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 16,
  },
  card: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  postBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
    marginBottom: 12,
  },
  readMore: {
    marginTop: 8,
    fontSize: 14,
    color: '#0a84ff',
    fontWeight: '600',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 32,
  },
  statusText: {
    marginTop: 12,
    fontSize: 14,
    color: '#555',
  },
  errorText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#c62828',
  },
  errorDetails: {
    marginTop: 8,
    fontSize: 14,
    color: '#444',
    textAlign: 'center',
  },
  separator: {
    height: 10,
  },
});