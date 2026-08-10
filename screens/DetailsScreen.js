import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params || {};

  if (!post) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.messageBox}>
          <Text style={styles.messageText}>No post details are available.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body}>{post.body}</Text>
        <View style={styles.metaCard}>
          <Text style={styles.metaLabel}>Post ID:</Text>
          <Text style={styles.metaValue}>{post.id}</Text>
        </View>
        <View style={styles.metaCard}>
          <Text style={styles.metaLabel}>User ID:</Text>
          <Text style={styles.metaValue}>{post.userId}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef2ff',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    color: '#334155',
    lineHeight: 24,
    marginBottom: 20,
  },
  metaCard: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    padding: 14,
    marginBottom: 12,
  },
  metaLabel: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
  },
  messageBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  messageText: {
    fontSize: 16,
    color: '#475569',
    textAlign: 'center',
  },
});
