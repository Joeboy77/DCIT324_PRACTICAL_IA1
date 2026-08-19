import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const NEWS_API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch(NEWS_API_URL);

        if (!response.ok) {
          throw new Error('Request failed');
        }

        const data = await response.json();
        setPosts(data);
      } catch (fetchError) {
        setError('Unable to load news. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function openDetails(post) {
    navigation.navigate('News Details', { post });
  }

  function renderPost({ item }) {
    return (
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.body} numberOfLines={3}>
          {item.body}
        </Text>
        <Pressable style={styles.button} onPress={() => openDetails(item)}>
          <Text style={styles.buttonText}>Read More</Text>
        </Pressable>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.centerContent}>
        <ActivityIndicator size="large" color="#1d4ed8" />
        <Text style={styles.message}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centerContent}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>CAMPUS NEWS</Text>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderPost}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f7fb',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  heading: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderColor: '#d1d5db',
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16,
  },
  title: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  body: {
    color: '#4b5563',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 12,
  },
  button: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#1d4ed8',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '700',
  },
  centerContent: {
    alignItems: 'center',
    backgroundColor: '#f4f7fb',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  message: {
    color: '#374151',
    fontSize: 16,
    marginTop: 12,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
});
