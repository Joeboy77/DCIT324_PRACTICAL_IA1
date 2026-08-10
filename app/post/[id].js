import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function DetailsScreen() {
  const { id, title, body } = useLocalSearchParams();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>NEWS DETAILS</Text>
      <Text style={styles.label}>Title:</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.label}>Post ID: {id}</Text>
      <View style={styles.divider} />
      <Text style={styles.body}>{body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    padding: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#0d4da0',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
    marginBottom: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#dddddd',
    marginVertical: 15,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444444',
  },
});
