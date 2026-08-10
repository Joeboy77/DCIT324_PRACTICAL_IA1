import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.course}>DCIT 324</Text>
        <Text style={styles.subTitle}>Mobile Application Development</Text>
        
        <View style={styles.divider} />

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.info}>Samuel Watson Tettey</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.info}>22237616</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', justifyContent: 'center', alignItems: 'center', padding: 20 },
  card: { backgroundColor: '#fff', width: '100%', padding: 25, borderRadius: 10, elevation: 3, alignItems: 'center' },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#0066cc', marginBottom: 5 },
  course: { fontSize: 18, fontWeight: '600', color: '#333' },
  subTitle: { fontSize: 14, color: '#666', marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#eee', width: '100%', marginVertical: 15 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#888', marginTop: 5 },
  info: { fontSize: 16, fontWeight: '500', color: '#222', marginBottom: 10 },
});