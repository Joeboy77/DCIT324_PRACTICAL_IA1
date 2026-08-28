import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ABOUT</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.appName}>Campus News</Text>
          <Text style={styles.courseCode}>DCIT 324</Text>
          <Text style={styles.courseTitle}>Mobile Application Development</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Developed by:</Text>
          <Text style={styles.value}>Elijah</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Student ID:</Text>
          <Text style={styles.value}>22040783</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    backgroundColor: '#2e7d32',
    padding: 16,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 4,
  },
  courseCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000000',
  },
  courseTitle: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#000000',
  },
});
