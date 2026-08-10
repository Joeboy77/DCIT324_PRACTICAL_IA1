import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Campus News</Text>
        <Text style={styles.subtitle}>DCIT 324</Text>
        <Text style={styles.description}>Mobile Application Development</Text>
              <View style={styles.section}>
          <Text style={styles.sectionTitle}>Developed by:</Text>
          <Text style={styles.sectionText}>Prince Kwaku Enam Ametefe</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Student ID:</Text>
          <Text style={styles.sectionText}>22019776</Text>
        </View>
        <Text style={styles.note}>This app fetches real campus news posts from an API and lets you read full details.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#d1d5db',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 18,
    color: '#2563eb',
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#475569',
    marginBottom: 20,
  },
  section: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  sectionText: {
    fontSize: 18,
    color: '#111827',
    fontWeight: '600',
  },
  note: {
    marginTop: 20,
    color: '#475569',
    fontSize: 14,
    lineHeight: 20,
  },
});
