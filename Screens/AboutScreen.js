import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ABOUT</Text>

      <Text style={styles.appName}>Campus News</Text>

      <Text style={styles.text}>DCIT 324</Text>

      <Text style={styles.text}>
        Mobile Application Development
      </Text>

      <Text style={styles.label}>Developed by:</Text>
      <Text style={styles.text}>Erin Dzifa Ntsua </Text>

      <Text style={styles.label}>Student ID:</Text>
      <Text style={styles.text}>22018211</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  appName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 5,
  },

  text: {
    fontSize: 16,
    marginBottom: 8,
  },
});