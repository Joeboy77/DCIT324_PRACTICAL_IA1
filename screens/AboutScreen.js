import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>About</Text>
      
      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.subtitle}>DCIT 324 Mobile Application Development</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Michael Anarfo</Text>
        
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22052414</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a3c34',
    marginBottom: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    alignItems: 'center',
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a3c34',
  },
  subtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    width: '100%',
    marginVertical: 20,
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1a3c34',
  },
});