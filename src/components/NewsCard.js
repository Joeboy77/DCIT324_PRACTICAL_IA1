import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

const NewsCard = ({ post, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>
        {post.title}
      </Text>

      <Text style={styles.body} numberOfLines={3}>
        {post.body}
      </Text>

      <Text style={styles.readMore}>
        Read More →
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1a1a1a',
  },

  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555555',
    marginBottom: 10,
  },

  readMore: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
});

export default NewsCard;