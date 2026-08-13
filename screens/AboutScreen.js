import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.description}>
        Campus News is a mobile application built for the DCIT 324 practical assessment.
      </Text>
      
      <Text style={styles.infoLabel}>Course Code:</Text>
      <Text style={styles.infoValue}>DCIT 324</Text>

      <Text style={styles.infoLabel}>Course Title:</Text>
      <Text style={styles.infoValue}>Mobile Application Development</Text>
      
      <Text style={styles.infoLabel}>Developed by:</Text>
      <Text style={styles.infoValue}>Marani</Text>

      <Text style={styles.infoLabel}>Student ID:</Text>
      <Text style={styles.infoValue}>22241909</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#334155',
    lineHeight: 22,
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#64748b',
    marginTop: 8,
  },
  infoValue: {
    fontSize: 16,
    color: '#0f172a',
    marginBottom: 8,
  },
});

