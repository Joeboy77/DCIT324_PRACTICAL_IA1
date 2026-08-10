import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

function parsePost(postParam) {
  if (!postParam) {
    return null;
  }

  const postJson = Array.isArray(postParam) ? postParam[0] : postParam;

  try {
    return JSON.parse(postJson);
  } catch {
    return null;
  }
}

export default function NewsDetailsScreen() {
  const { id, post: postParam } = useLocalSearchParams();
  const post = parsePost(postParam);

  if (!post) {
    return (
      <View style={styles.centered}>
        <Stack.Screen options={{ title: 'News Details' }} />
        <Text style={styles.errorTitle}>Post not found</Text>
        <Text style={styles.errorText}>Return to Home and select a news item again.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: 'News Details' }} />

      <Text style={styles.kicker}>Post ID: {post.id}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#f5f7f8',
    flex: 1,
  },
  content: {
    padding: 20,
  },
  kicker: {
    color: '#0f766e',
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  title: {
    color: '#102027',
    fontSize: 28,
    fontWeight: '800',
    lineHeight: 34,
    marginBottom: 18,
    textTransform: 'capitalize',
  },
  body: {
    color: '#33434c',
    fontSize: 17,
    lineHeight: 27,
  },
  centered: {
    alignItems: 'center',
    backgroundColor: '#f5f7f8',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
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
