import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>NEWS DETAILS</Text>

      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{post.title}</Text>

      <Text style={styles.label}>Post ID:</Text>
      <Text style={styles.id}>{post.id}</Text>

      <Text style={styles.label}>News:</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },

  title: {
    fontSize: 20,
    marginBottom: 10,
  },

  id: {
    fontSize: 16,
    marginBottom: 10,
  },

  body: {
    fontSize: 16,
    lineHeight: 24,
  },
});