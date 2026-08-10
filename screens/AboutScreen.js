import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>GF</Text>
        </View>
        <Text style={styles.header}>Campus News App</Text>
        <Text style={styles.subHeader}>DCIT 324 — Mobile Application Development</Text>
        
        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Developer Name</Text>
          <Text style={styles.value}>Gyabaah Felix</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Student ID</Text>
          <Text style={styles.value}>11227253</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f2f5', justifyContent: 'center' },
  card: { 
    backgroundColor: '#ffffff', 
    padding: 24, 
    borderRadius: 12, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3 
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#0066cc',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  avatarText: { color: '#ffffff', fontSize: 22, fontWeight: 'bold' },
  header: { fontSize: 22, fontWeight: 'bold', color: '#1a1a1a', marginBottom: 4 },
  subHeader: { fontSize: 13, color: '#666', marginBottom: 12, textAlign: 'center' },
  divider: { height: 1, width: '100%', backgroundColor: '#eaeaea', marginVertical: 16 },
  infoRow: { width: '100%', alignItems: 'center', marginBottom: 12 },
  label: { fontSize: 12, color: '#888', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  value: { fontSize: 18, fontWeight: '700', color: '#0066cc' }
});