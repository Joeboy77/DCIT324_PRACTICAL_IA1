import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>

      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>

        <Text style={styles.info}>DCIT 324</Text>

        <Text style={styles.info}>
          Mobile Application Development
        </Text>

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.name}>Priscilla</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.name}>22056561</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
    justifyContent: 'center',
  },

  header: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },

  card: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ddd',
  },

  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
  },

  info: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 5,
  },

  name: {
    fontSize: 17,
  },
});