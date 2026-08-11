import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function NewsDetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{post.title}</Text>

        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.id}>{post.id}</Text>

        <Text style={styles.label}>News:</Text>
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },

  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },

  id: {
    fontSize: 16,
  },

  body: {
    fontSize: 16,
    lineHeight: 24,
  },
});