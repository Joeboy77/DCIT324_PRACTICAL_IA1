import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView
} from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { post } = route.params || {};

  if (!post) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>No post details available.</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>← Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>NEWS DETAILS</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.idContainer}>
            <Text style={styles.idLabel}>Post ID:</Text>
            <Text style={styles.idValue}>{post.id}</Text>
          </View>

          <Text style={styles.titleLabel}>Title:</Text>
          <Text style={styles.titleText}>{post.title}</Text>

          <View style={styles.divider} />

          <Text style={styles.bodyLabel}>Content:</Text>
          <Text style={styles.bodyText}>{post.body}</Text>
        </View>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Return to Home</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  content: {
    padding: 20,
  },
  headerBadge: {
    backgroundColor: '#0066cc',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  headerBadgeText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 20,
    borderWidth: 1,
    borderColor: '#e1e8ed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 20,
  },
  idContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    backgroundColor: '#f0f4f8',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  idLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#555555',
    marginRight: 6,
  },
  idValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0066cc',
  },
  titleLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  titleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
    lineHeight: 24,
    textTransform: 'capitalize',
  },
  divider: {
    height: 1,
    backgroundColor: '#e1e8ed',
    marginVertical: 16,
  },
  bodyLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#888888',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  bodyText: {
    fontSize: 15,
    color: '#333333',
    lineHeight: 24,
  },
  backButton: {
    backgroundColor: '#0066cc',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
});
