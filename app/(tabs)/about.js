import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>ABOUT</Text>
      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.text}>DCIT 324</Text>
      <Text style={styles.text}>Mobile Application Development IA</Text>
      <View style={styles.divider} />
      <Text style={styles.text}>Developed by:</Text>
      <Text style={styles.name}>Enoch Amankwah</Text>
      <Text style={styles.text}>Student ID:</Text>
      <Text style={styles.name}>22232235</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 20,
  },
  appName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8,
  },
  text: {
    fontSize: 16,
    color: '#444444',
    marginBottom: 4,
    textAlign: 'center',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 12,
    marginTop: 4,
  },
  divider: {
    height: 1,
    width: '80%',
    backgroundColor: '#cccccc',
    marginVertical: 50,
  },
});
