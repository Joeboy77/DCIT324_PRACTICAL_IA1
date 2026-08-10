import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NewsCard({ post, onPress }) {
  const preview = post.body.length > 90 ? `${post.body.slice(0, 90)}...` : post.body;

  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Read more: ${post.title}`}
    >
      <View style={styles.cardContent}>
        <Text style={styles.postLabel}>CAMPUS UPDATE</Text>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{preview}</Text>
        <Text style={styles.readMore}>Read More</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#d9e4ef',
  },
  cardContent: {
    gap: 7,
  },
  postLabel: {
    color: '#416b98',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#183b5b',
  },
  body: {
    fontSize: 14,
    color: '#5d7082',
    lineHeight: 20,
  },
  readMore: {
    marginTop: 4,
    color: '#416b98',
    fontWeight: '800',
  },
});
