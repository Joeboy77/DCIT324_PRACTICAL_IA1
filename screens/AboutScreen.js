import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>

      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.subtitle}>DCIT 324</Text>
      <Text style={styles.subtitle}>Mobile Application Development</Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Developed by:</Text>
      <Text style={styles.value}>Emmanuel Seglah</Text>

      <Text style={styles.label}>Student ID:</Text>
      <Text style={styles.value}>22144981</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  appName: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 2 },
  divider: { width: '80%', height: 1, backgroundColor: '#ddd', marginVertical: 20 },
  label: { fontSize: 14, color: '#888', marginTop: 8 },
  value: { fontSize: 16, fontWeight: '500' },
});