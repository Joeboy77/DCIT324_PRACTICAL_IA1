import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const post = route?.params?.post || {
    id: 'N/A',
    title: 'No Post Selected',
    body: 'No details available for this post.',
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerBadgeContainer}>
          <Text style={styles.badgeText}>POST ID: {post.id}</Text>
        </View>

        <Text style={styles.title}>{post.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.sectionLabel}>CONTENT</Text>
        <Text style={styles.body}>{post.body}</Text>

        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Return to Campus News</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContent: {
    padding: 20,
  },
  headerBadgeContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#e6f0fa',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    marginBottom: 16,
  },
  badgeText: {
    color: '#0056b3',
    fontWeight: '700',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1a1a1a',
    lineHeight: 30,
    textTransform: 'capitalize',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e8ecef',
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 10,
  },
  body: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 26,
    marginBottom: 32,
  },
  backButton: {
    backgroundColor: '#f0f4f8',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d0d7de',
  },
  backButtonText: {
    color: '#0056b3',
    fontSize: 15,
    fontWeight: '600',
  },
});
