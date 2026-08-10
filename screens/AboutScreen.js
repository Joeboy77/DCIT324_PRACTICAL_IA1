import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.subtitle}>DCIT 324 Mobile Application Development</Text>
      <View style={styles.divider} />
      <Text style={styles.developer}>Developed by:Gilead Kwadwo Aboagye</Text>
      <Text style={styles.studentId}>Student ID: 22235224</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 20,
  },
  developer: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 6,
  },
  studentId: {
    fontSize: 16,
    color: '#555',
  },
});

export default AboutScreen;