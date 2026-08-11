import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params || {};

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>No post data available.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.badge}>Post ID: {post.id}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  badge: { fontSize: 14, color: '#666', fontWeight: 'bold', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111', marginBottom: 16, textTransform: 'capitalize' },
  body: { fontSize: 16, color: '#333', lineHeight: 24 }
});