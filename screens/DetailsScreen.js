import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.id}>{post.id}</Text>

        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{post.title}</Text>

        <Text style={styles.label}>Content:</Text>
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  header: {
    fontSize: 22, fontWeight: 'bold', textAlign: 'center',
    backgroundColor: '#1a73e8', color: '#fff',
    paddingVertical: 16, letterSpacing: 1,
  },
  card: {
    backgroundColor: '#fff', margin: 16, borderRadius: 8,
    padding: 20, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4,
  },
  label: { fontSize: 12, color: '#1a73e8', fontWeight: '700', marginTop: 14, textTransform: 'uppercase' },
  id: { fontSize: 15, color: '#333', marginTop: 4 },
  title: { fontSize: 17, fontWeight: 'bold', color: '#1a1a1a', marginTop: 4, textTransform: 'capitalize', lineHeight: 24 },
  body: { fontSize: 15, color: '#444', marginTop: 4, lineHeight: 22 },
});
