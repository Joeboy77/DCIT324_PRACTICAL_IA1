import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>
      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.postId}>Post ID: {post.id}</Text>
      <Text style={styles.body}>{post.body}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 14, color: '#666', marginTop: 8 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  postId: { fontSize: 14, color: '#888', marginBottom: 16 },
  body: { fontSize: 15, lineHeight: 22 },
  button: { marginTop: 24, backgroundColor: '#007AFF', padding: 12, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600' },
});