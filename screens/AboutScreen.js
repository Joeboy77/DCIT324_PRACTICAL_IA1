import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>About</Text>

      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.course}>DCIT 324</Text>
        <Text style={styles.course}>Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Dennis</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22238484</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6f8',
    padding: 20,
  },
  heading: {
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e4e8',
  },
  appName: {
    fontSize: 25,
    fontWeight: '700',
    marginBottom: 6,
  },
  course: {
    fontSize: 16,
    marginBottom: 3,
  },
  divider: {
    height: 1,
    backgroundColor: '#ddd',
    marginVertical: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
  },
  value: {
    fontSize: 17,
    marginTop: 3,
  },
});
