import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Campus News</Text>
        <Text style={styles.item}>DCIT 324</Text>
        <Text style={styles.item}>Mobile Application Development</Text>

        <View style={{ height: 16 }} />
        <Text style={styles.subtitle}>Developed by</Text>
        <Text style={styles.item}>David Adjei Boafo</Text>
        <Text style={styles.item}>Student ID: 22046873</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F3F6FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
    color: '#374151',
  },
  item: {
    fontSize: 16,
    marginTop: 4,
    color: '#4B5563',
  },
});
