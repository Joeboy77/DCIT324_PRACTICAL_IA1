import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.item}>DCIT 324</Text>
      <Text style={styles.item}>Mobile Application Development</Text>
      <View style={{ height: 12 }} />
      <Text style={styles.subtitle}>Developed by:</Text>
      <Text style={styles.item}>David Adjei Boafo</Text>
      <Text style={styles.item}>Student ID: 22046873</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 8,
  },
  item: {
    fontSize: 16,
    marginTop: 4,
  },
});
