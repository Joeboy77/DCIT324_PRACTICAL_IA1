import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ABOUT</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.appName}>Justice Ofori Adjei Amankwah's Campus News</Text>
        <Text style={styles.subText}>DCIT 324</Text>
        <Text style={styles.subText}>Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Justice Ofori Adjei Amankwah</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22055166</Text>

        <View style={styles.divider} />

        <Text style={styles.description}>
          Justice Ofori Adjei Amankwah's Campus News is a simple mobile app that lets users browse news
          posts, view full details of a selected post, and learn more about
          the app.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
  },
  header: {
    padding: 16,
    backgroundColor: '#2c3e50',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  content: {
    padding: 24,
    alignItems: 'center',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 6,
  },
  subText: {
    fontSize: 14,
    color: '#555',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 20,
  },
  label: {
    fontSize: 13,
    color: '#888',
    marginTop: 8,
  },
  value: {
    fontSize: 17,
    fontWeight: '600',
    color: '#2c3e50',
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
    textAlign: 'center',
  },
});
