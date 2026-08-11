import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Campus News</Text>
        <Text style={styles.subtitle}>DCIT 324 - Mobile Application Development</Text>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Developed by:</Text>
          <Text style={styles.sectionText}>Opoku Prince Ofosu</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Student ID:</Text>
          <Text style={styles.sectionText}>22245343</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f7f9fb',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: 'red',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4a4a4a',
    marginBottom: 16,
  },
  section: {
    marginBottom: 12,
  },
  sectionLabel: {
    fontSize: 14,
    color: '#5c5c5c',
    marginBottom: 4,
  },
  sectionText: {
    fontSize: 16,
    color: '#333333',
  },
});