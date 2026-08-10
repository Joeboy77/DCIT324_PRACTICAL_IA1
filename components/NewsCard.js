import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import theme from '../theme';

export default function NewsCard({ post, onPress }) {
  if (!post) {
    return null;
  }

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body} numberOfLines={2}>
        {post.body}
      </Text>
      <Text style={styles.buttonText}>Read More</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
    marginBottom: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textLight,
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: theme.colors.textMuted,
    lineHeight: 20,
    marginBottom: 10,
  },
  buttonText: {
    color: theme.colors.primary,
    fontWeight: '600',
  },
});
