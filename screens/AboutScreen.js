import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.subtitle}>Mobile Application Development</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Louis kwaku Ansah</Text>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22241242</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#f4f4f6' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0066cc', marginBottom: 4 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 24 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', elevation: 2 },
  label: { fontSize: 14, color: '#888', marginTop: 10 },
  value: { fontSize: 18, fontWeight: 'bold', color: '#222' }
});