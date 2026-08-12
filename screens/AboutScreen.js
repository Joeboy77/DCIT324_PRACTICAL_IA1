import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus News</Text>
      <Text style={styles.subheading}>DCIT324 - Mobile Appication Development</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Fafali</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>22052103</Text>
      </View>
    </View>
   );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems:'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 14,
    color: '#666',
    marginBottom: 30,
    textAlign: 'center',
  },
  section: {
    marginBottom: 16,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    color: '#888'
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
  },
});