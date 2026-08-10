import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.info}>DCIT 324</Text>
      <Text style={styles.info}>Mobile Application Development</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Vanessa Addi</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22087398</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  appName: {
    color: '#111827',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  info: {
    color: '#374151',
    fontSize: 17,
    marginBottom: 6,
    textAlign: 'center',
  },
  section: {
    alignItems: 'center',
    marginTop: 24,
  },
  label: {
    color: '#6b7280',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  value: {
    color: '#1d4ed8',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
});
