import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import theme from '../theme';

export default function DetailsScreen({ route }) {
  const post = route?.params?.post;

  if (!post) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.message}>No news article was selected.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>Post ID: {post.id}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    padding: 20,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.textLight,
    marginBottom: 10,
  },
  meta: {
    fontSize: 14,
    color: theme.colors.textMuted,
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textLight,
  },
  message: {
    fontSize: 16,
    color: theme.colors.textLight,
    textAlign: 'center',
  },
});
