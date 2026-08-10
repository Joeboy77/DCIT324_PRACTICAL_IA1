import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>
      <View style={styles.content}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.line}>DCIT 324</Text>
        <Text style={styles.line}>Mobile Application Development</Text>

        <Text style={styles.sectionLabel}>Developed by:</Text>
        <Text style={styles.line}>Your Name</Text>

        <Text style={styles.sectionLabel}>Student ID:</Text>
        <Text style={styles.line}>Your Student ID</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#2E5AAC',
    color: '#fff',
    textAlign: 'center',
  },
  content: { padding: 20, alignItems: 'center' },
  appName: { fontSize: 22, fontWeight: 'bold', marginBottom: 4 },
  line: { fontSize: 15, color: '#333', marginBottom: 4 },
  sectionLabel: { fontSize: 14, color: '#666', marginTop: 14, marginBottom: 2 },
});