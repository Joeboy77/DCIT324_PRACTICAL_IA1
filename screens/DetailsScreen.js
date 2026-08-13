import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { id, title, body } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>

      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.postId}>Post ID: {id}</Text>

      <Text style={styles.body}>{body}</Text>

      <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16, textAlign: 'center', color: '#222' },
  label: { fontSize: 13, color: '#888', marginBottom: 4 },
  title: { fontSize: 19, fontWeight: '700', color: '#111', marginBottom: 10 },
  postId: { fontSize: 14, color: '#2563eb', marginBottom: 16, fontWeight: '600' },
  body: { fontSize: 15, lineHeight: 22, color: '#333', marginBottom: 24 },
  button: { backgroundColor: '#2563eb', paddingVertical: 12, borderRadius: 6, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 15 },
});