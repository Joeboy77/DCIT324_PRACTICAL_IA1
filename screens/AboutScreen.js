import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>

      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.course}>DCIT 324</Text>
      <Text style={styles.course}>Mobile Application Development</Text>

      <Text style={[styles.section, { marginTop: 20 }]}>Developed by:</Text>
      <Text style={styles.info}>TERKPERTEY Kelly DJAGA</Text>

      <Text style={styles.section}>Student ID:</Text>
      <Text style={styles.info}>22012687</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  header: { fontSize: 18, fontWeight: '800', marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  course: { fontSize: 14, color: '#333', marginTop: 6 },
  section: { fontSize: 14, fontWeight: '700', marginTop: 12 },
  info: { fontSize: 16 },
});

export default AboutScreen;
