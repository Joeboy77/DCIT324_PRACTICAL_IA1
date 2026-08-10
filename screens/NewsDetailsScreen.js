import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function NewsDetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>NEWS DETAILS</Text>

      <Text style={styles.title}>{post.title}</Text>

      <View style={styles.divider} />

      <Text style={styles.id}>Post ID: {post.id}</Text>

      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 12,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    lineHeight: 34,
    textTransform: 'capitalize',
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 18,
  },
  id: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 18,
  },
  body: {
    fontSize: 17,
    lineHeight: 27,
  },
});
