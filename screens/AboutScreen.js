import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>
      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <View style={styles.divider} />

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>DCIT 324</Text>
        <Text style={styles.value}>Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed by</Text>
        <Text style={styles.value}>OBADIAH DONKOR</Text>

        <Text style={styles.label}>22033341</Text>
        <Text style={styles.value}>Your Student ID</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Data Source</Text>
        <Text style={styles.value}>JSONPlaceholder API</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  header: {
    fontSize: 22, fontWeight: 'bold', textAlign: 'center',
    backgroundColor: '#1a73e8', color: '#fff',
    paddingVertical: 16, letterSpacing: 1,
  },
  card: {
    backgroundColor: '#fff', margin: 16, borderRadius: 8,
    padding: 20, elevation: 2,
    shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4,
  },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#1a73e8', textAlign: 'center', marginBottom: 4 },
  divider: { height: 1, backgroundColor: '#e0e0e0', marginVertical: 14 },
  label: { fontSize: 12, color: '#1a73e8', fontWeight: '700', textTransform: 'uppercase', marginTop: 8 },
  value: { fontSize: 15, color: '#333', marginTop: 2 },
});
