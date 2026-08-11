import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

const DetailsScreen = ({ route }) => {
  const post = route.params?.post;

  if (!post) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>No post data provided.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>

      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{post.title}</Text>

      <Text style={styles.label}>Post ID:</Text>
      <Text style={styles.id}>{String(post.id)}</Text>

      <Text style={styles.label}>Body:</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  label: { fontSize: 14, fontWeight: '700', marginTop: 12 },
  title: { fontSize: 16, marginTop: 6 },
  id: { fontSize: 14, marginTop: 6, color: '#555' },
  body: { fontSize: 15, marginTop: 8, lineHeight: 20 },
  error: { color: '#900' },
});

export default DetailsScreen;
