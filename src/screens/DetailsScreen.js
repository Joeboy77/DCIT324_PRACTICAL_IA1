import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params || {};

  if (!post) {
    return (
      <View style={styles.center}>
        <Text>No post data provided.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Post ID</Text>
      <Text style={styles.value}>{post.id}</Text>

      <Text style={styles.label}>Title</Text>
      <Text style={styles.title}>{post.title}</Text>

      <Text style={styles.label}>Body</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  label: { color: '#666', marginTop: 12, marginBottom: 4 },
  value: { fontSize: 14 },
  title: { fontSize: 18, fontWeight: '700' },
  body: { marginTop: 8, fontSize: 15, lineHeight: 22 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});
