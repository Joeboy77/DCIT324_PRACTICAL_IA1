import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NewsCard({ post, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body} numberOfLines={3}>
          {post.body}
        </Text>
        <Text style={styles.readMore}>Read More</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginBottom: 12,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flexDirection: 'column',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
    color: 'red',
  },
  body: {
    fontSize: 14,
    color: '#4a4a4a',
    marginBottom: 12,
    lineHeight: 20,
  },
  readMore: {
    fontSize: 14,
    color: '#1d6fa5',
    fontWeight: '600',
  },
});