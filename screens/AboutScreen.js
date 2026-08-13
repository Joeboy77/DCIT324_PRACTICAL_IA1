import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus News</Text>
      <Text style={styles.subheading}>DCIT 324</Text>
      <Text style={styles.subheading}>Mobile Application Development</Text>

      <View style={styles.divider} />

      <Text style={styles.label}>Developed by</Text>
      <Text style={styles.value}>Selina Yeboah</Text>

      <Text style={styles.label}>Student ID</Text>
      <Text style={styles.value}>22040255</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 15,
    color: '#6b7280',
    marginBottom: 2,
  },
  divider: {
    width: '60%',
    height: 1,
    backgroundColor: '#e5e7eb',
    marginVertical: 20,
  },
  label: {
    fontSize: 13,
    color: '#9ca3af',
    marginTop: 10,
  },
  value: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1f2937',
  },
});