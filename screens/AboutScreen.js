import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ABOUT</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.course}>DCIT 324 Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Sohah Kingsley Alexander</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22051653</Text>

        <View style={styles.divider} />

        <Text style={styles.description}>
          This application fetches and displays news posts from an API,
          allowing users to browse headlines and view full article details.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A90D9',
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  course: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 20,
  },
  label: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
    marginBottom: 4,
  },
  value: {
    fontSize: 17,
    color: '#333',
    fontWeight: '500',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
  },
});