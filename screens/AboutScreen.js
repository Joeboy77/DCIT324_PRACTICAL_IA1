import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
} from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerCard}>
          <Text style={styles.appTitle}>Campus News</Text>
          <Text style={styles.appSubtitle}>DCIT 324 — Mobile Application Development</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardHeader}>DEVELOPER INFORMATION</Text>
          
          <View style={styles.infoRow}>
            <Text style={styles.label}>Developed by:</Text>
            <Text style={styles.value}>Rushdan</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Student ID:</Text>
            <Text style={styles.value}>22102540</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Course:</Text>
            <Text style={styles.value}>DCIT 324</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollContent: {
    padding: 20,
  },
  headerCard: {
    backgroundColor: '#0056b3',
    borderRadius: 14,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  appTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 6,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#d0e2ff',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  cardHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 16,
  },
  infoRow: {
    paddingVertical: 8,
  },
  label: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f4f8',
    marginVertical: 4,
  },
});
