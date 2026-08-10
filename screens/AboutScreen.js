import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Campus News</Text>
        <Text style={styles.subHeader}>DCIT 324 — Mobile Application Development</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Gyabaah Felix</Text>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>11227253</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5', justifyContent: 'center' },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 8, elevation: 2, alignItems: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#0066cc', marginBottom: 4 },
  subHeader: { fontSize: 14, color: '#666', marginBottom: 16, textAlign: 'center' },
  divider: { height: 1, width: '100%', backgroundColor: '#eee', marginVertical: 16 },
  label: { fontSize: 14, color: '#888', marginTop: 8 },
  value: { fontSize: 18, fontWeight: 'bold', color: '#333' }
});