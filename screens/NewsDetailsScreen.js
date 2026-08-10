import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NewsDetailsScreen({ navigation, route }) {
  // Get the data passed from HomeScreen
  const { postId, title, body } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📄 News Details</Text>
      
      <View style={styles.detailsCard}>
        <Text style={styles.postId}>Post ID: {postId}</Text>
        
        <Text style={styles.title}>{title}</Text>
        
        <View style={styles.divider} />
        
        <Text style={styles.body}>{body}</Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>← Go Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a3c34',
    marginBottom: 16,
  },
  detailsCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  postId: {
    fontSize: 14,
    color: '#888',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a3c34',
    marginBottom: 12,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 12,
  },
  body: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
  backButton: {
    marginTop: 20,
    paddingVertical: 14,
    backgroundColor: '#2D6A4F',
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});