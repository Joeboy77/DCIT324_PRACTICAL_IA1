import { StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Post ID</Text>
      <Text style={styles.postId}>{post.id}</Text>

      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
  },
  label: {
    color: '#6b7280',
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  postId: {
    color: '#1d4ed8',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  title: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
    lineHeight: 30,
    marginBottom: 14,
    textTransform: 'capitalize',
  },
  body: {
    color: '#374151',
    fontSize: 16,
    lineHeight: 24,
  },
});
