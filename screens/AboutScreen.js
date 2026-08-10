import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  Image
} from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.appCard}>
          <Text style={styles.appIcon}>📰</Text>
          <Text style={styles.appName}>Campus News</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.sectionTitle}>Course Info</Text>
          <Text style={styles.infoText}>DCIT 324</Text>
          <Text style={styles.subtitleText}>Mobile Application Development</Text>
          
          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Developer Info</Text>
          <Text style={styles.developerLabel}>Developed by:</Text>
          <Text style={styles.developerValue}>Richard</Text>
          
          <Text style={styles.developerLabel}>Student ID:</Text>
          <Text style={styles.developerValue}>22106332</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  appCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  appIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  appVersion: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#007bff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
  },
  subtitleText: {
    fontSize: 14,
    color: '#495057',
    marginTop: 2,
    textAlign: 'center',
  },
  developerLabel: {
    fontSize: 13,
    color: '#6c757d',
    marginTop: 8,
  },
  developerValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212529',
    marginTop: 2,
  },
});
