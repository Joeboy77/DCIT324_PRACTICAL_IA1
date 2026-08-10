import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { id, title, body } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>
      <View style={styles.content}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.postId}>Post ID: {id}</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#2E5AAC',
    color: '#fff',
    textAlign: 'center',
  },
  content: { padding: 16 },
  label: { fontSize: 14, color: '#666', marginBottom: 4 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  postId: { fontSize: 14, color: '#2E5AAC', marginBottom: 16 },
  body: { fontSize: 15, color: '#333', lineHeight: 22 },
});