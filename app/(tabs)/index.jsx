import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { router } from 'expo-router';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

function truncateText(text, maxLength = 120) {
  if (!text || text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength).trim()}...`;
}

export default function HomeScreen() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        setLoading(true);
        setError('');

        const response = await fetch(POSTS_URL);

        if (!response.ok) {
          throw new Error('Unable to load campus news.');
        }

        const data = await response.json();

        if (isMounted) {
          setPosts(data);
        }
      } catch (fetchError) {
        if (isMounted) {
          setError(fetchError.message || 'Something went wrong while loading news.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  function openPost(post) {
    router.push({
      pathname: `/post/${post.id}`,
      params: {
        post: JSON.stringify(post),
      },
    });
  }

  function renderPost({ item }) {
    return (
      <Pressable
        style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
        onPress={() => openPost(item)}
      >
        <View>
          
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardBody}>{truncateText(item.body)}</Text>
        </View>
      </Pressable>
    );
  }

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0f766e" />
        <Text style={styles.loadingText}>Loading campus news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorTitle}>Could not fetch posts</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderPost}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.kicker}>Campus News</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fffffff',
  },
  listContent: {
    padding: 18,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 18,
  },
  kicker: {
    color: '#0000000',
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  card: {
    alignItems: 'flex-start',
    backgroundColor: '#ffffff',
    borderColor: '#dbe4ea',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    marginBottom: 12,
    padding: 14,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    color: '#102027',
    fontSize: 18,
    fontWeight: '500',
    lineHeight: 22,
    textTransform: 'capitalize',
  },
  cardBody: {
    color: '#52616b',
    fontSize: 16,
    lineHeight: 20,
    marginTop: 6,
  },
  centered: {
    alignItems: 'center',
    backgroundColor: '#f5f7f8',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  loadingText: {
    color: '#52616b',
    fontSize: 16,
    marginTop: 14,
  },
  errorTitle: {
    color: '#b42318',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    textAlign: 'center',
  },
  errorText: {
    color: '#52616b',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
});
