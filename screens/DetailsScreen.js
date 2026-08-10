import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>

      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{post.title}</Text>

      <Text style={styles.postId}>Post ID: {post.id}</Text>

      <Text style={styles.body}>{post.body}</Text>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 14, color: '#666', marginBottom: 4 },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  postId: { fontSize: 14, color: '#888', marginBottom: 16 },
  body: { fontSize: 16, lineHeight: 22, color: '#333', marginBottom: 24 },
  backButton: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});