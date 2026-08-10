import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const NewsDetailsScreen = ({ route }) => {
  const { postId, title, body } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.id}>Post ID: {postId}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  id: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
});

export default NewsDetailsScreen;