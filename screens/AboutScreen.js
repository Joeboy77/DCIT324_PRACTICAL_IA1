import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>

      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.subText}>DCIT 324</Text>
      <Text style={styles.subText}>Mobile Application Development</Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Developed by:</Text>
      <Text style={styles.value}>Usman Etaaf Sutura</Text>

      <Text style={styles.label}>Student ID:</Text>
      <Text style={styles.value}>22039979</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#222' },
  appName: { fontSize: 18, fontWeight: '700', color: '#111' },
  subText: { fontSize: 14, color: '#555', marginTop: 4 },
  divider: { width: '60%', height: 1, backgroundColor: '#e0e0e0', marginVertical: 20 },
  label: { fontSize: 13, color: '#888', marginTop: 8 },
  value: { fontSize: 16, fontWeight: '600', color: '#111' },
});