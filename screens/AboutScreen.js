import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.subtitle}>DCIT 324 — Mobile Application Development</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Sims Enyce</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22059959</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    marginBottom: 24,
  },
  section: {
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  label: {
    fontSize: 13,
    color: '#888',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
  },
});