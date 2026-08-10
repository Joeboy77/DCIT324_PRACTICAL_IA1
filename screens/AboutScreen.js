import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>
      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.text}>DCIT 324</Text>
      <Text style={styles.text}>Mobile Application Development</Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Developed by:</Text>
      <Text style={styles.value}>Alvin</Text>

      <Text style={styles.label}>Student ID:</Text>
      <Text style={styles.value}>22021147</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  appName: { fontSize: 18, fontWeight: '600', marginBottom: 4 },
  text: { fontSize: 14, color: '#555', marginBottom: 2 },
  divider: { height: 1, backgroundColor: '#ddd', width: '80%', marginVertical: 20 },
  label: { fontSize: 14, color: '#888', marginTop: 8 },
  value: { fontSize: 16, fontWeight: '600' },
});