import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

export default function NewsDetailsScreen({ route, navigation }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>
      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.postId}>Post ID: {post.id}</Text>
      <Text style={styles.body}>{post.body}</Text>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 13, color: '#888', marginBottom: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8 },
  postId: { fontSize: 14, color: '#2563eb', marginBottom: 14 },
  body: { fontSize: 15, lineHeight: 22, color: '#333', marginBottom: 24 },
  backBtn: { backgroundColor: '#2563eb', paddingVertical: 10, borderRadius: 6, alignItems: 'center' },
  backText: { color: '#fff', fontWeight: '600' },
});
