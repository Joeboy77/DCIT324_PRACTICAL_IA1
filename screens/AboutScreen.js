import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, Platform } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Text style={styles.header}>ABOUT</Text>

        <Text style={styles.title}>Campus News</Text>
        <Text style={styles.text}>DCIT 324</Text>
        <Text style={styles.text}>Mobile Application Development</Text>

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Kelvin</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22159683</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    padding: 20,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'gold',
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    marginBottom: 4,
    color: '#555555',
  },
  label: {
    fontWeight: 'bold',
    marginTop: 12,
    fontSize: 14,
    color: 'green',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
