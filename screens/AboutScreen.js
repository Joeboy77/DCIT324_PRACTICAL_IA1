import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>ABOUT</Text>

        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.subText}>DCIT 324</Text>
        <Text style={styles.subText}>Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Your Name</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>Your Student ID</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 24,
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    letterSpacing: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2563eb',
  },
  subText: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#e2e8f0',
    marginVertical: 20,
  },
  label: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginTop: 2,
  },
});
