import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.screen}>
      <View style={styles.panel}>
        <Text style={styles.value}>Campus News</Text>

        <Text style={styles.label}>DCIT 324</Text>
        <Text style={styles.value}>Mobile Application Development</Text>

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Jedidiah Nii Saban Delali Annan</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>22037871</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#f5f7f8',
    flex: 1,
    padding: 18,
  },
  panel: {
    backgroundColor: '#ffffff',
    borderColor: '#dbe4ea',
    borderRadius: 8,
    borderWidth: 1,
    padding: 20,
  },
  label: {
    color: '#000000',
    fontSize: 12,
    marginTop: 16,
    textTransform: 'uppercase',
  },
  value: {
    color: '#102027',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 25,
    marginTop: 4,
  },
});
