import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params || {};

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>No post data provided.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.meta}>Post ID: {post.id}</Text>
        <View style={{ height: 8 }} />
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F3F6FB',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 10,
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
    color: '#1E293B',
  },
  meta: {
    color: '#6B7280',
    fontSize: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    color: '#333',
    marginTop: 8,
  },
});
