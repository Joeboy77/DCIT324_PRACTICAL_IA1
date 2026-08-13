import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function NewsDetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>Post ID: {post.id}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
    textTransform: 'capitalize',
    marginBottom: 8,
  },
  meta: {
    fontSize: 13,
    color: '#9ca3af',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#374151',
  },
});