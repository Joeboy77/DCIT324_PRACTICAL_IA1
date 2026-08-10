import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>About</Text>
      <View style={styles.divider} />
      <Text style={{fontSize: 16, lineHeight: 24, color: '#444'}}> DCIT 324 Mobile Application Development</Text>

        <Text style={styles.text}>
        Developed by:
        Dormenyo Mawulorm Kwadzo 
      </Text>
      <Text style={styles.text}>
        Student ID: 22129577
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginVertical: 12 },
  divider: { height: 1, backgroundColor: '#ddd', marginBottom: 16 },
  text: { fontSize: 15, lineHeight: 22, color: '#444' },
});