import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ABOUT</Text>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.line}>DCIT 324</Text>
      <Text style={styles.line}>Mobile Application Development</Text>
      <Text style={styles.sub}>Developed by:</Text>
      <Text style={styles.line}>Joseph Gtimah</Text>
      <Text style={styles.line}>Student ID: 11116307</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  title: { fontSize: 16, marginBottom: 6 },
  line: { fontSize: 14, marginBottom: 4 },
  sub: { marginTop: 12, fontWeight: '600' },
});
