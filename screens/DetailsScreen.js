import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.tag}>CAMPUS NEWS</Text>
          <Text style={styles.idLabel}>Post ID: {post.id}</Text>
        </View>
        <Text style={styles.title}>{post.title}</Text>
        <View style={styles.divider} />
        <Text style={styles.body}>{post.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5' },
  content: { padding: 16 },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 20, 
    borderRadius: 12, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3 
  },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  tag: { fontSize: 12, fontWeight: 'bold', color: '#0066cc', backgroundColor: '#e6f0fa', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  idLabel: { fontSize: 13, color: '#888', fontWeight: '600' },
  title: { fontSize: 22, fontWeight: 'bold', textTransform: 'capitalize', color: '#1a1a1a', marginBottom: 14, lineHeight: 28 },
  divider: { height: 1, backgroundColor: '#eaeaea', marginVertical: 14 },
  body: { fontSize: 16, color: '#333', lineHeight: 26 }
});