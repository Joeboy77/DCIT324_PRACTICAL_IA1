import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {post.title}
      </Text>

      <Text style={styles.body}>
        {post.body}
      </Text>

      <Text style={styles.info}>
        Post ID: {post.id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  body: {
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 20,
  },

  info: {
    fontSize: 14,
  },
});