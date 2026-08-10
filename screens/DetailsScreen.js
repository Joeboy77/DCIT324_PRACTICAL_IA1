import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.idLabel}>Post ID: {post.id}</Text>
        <Text style={styles.title}>{post.title}</Text>
        <View style={styles.divider} />
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 16 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 8, elevation: 2 },
  idLabel: { fontSize: 14, color: '#888', fontWeight: 'bold', marginBottom: 8 },
  title: { fontSize: 22, fontWeight: 'bold', textTransform: 'capitalize', color: '#333', marginBottom: 12 },
  divider: { height: 1, backgroundColor: '#eee', marginVertical: 12 },
  body: { fontSize: 16, color: '#444', lineHeight: 24 }
});