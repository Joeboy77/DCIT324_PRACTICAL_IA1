import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Platform } from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { post } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Text style={styles.header}>NEWS DETAILS</Text>

        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{post.title}</Text>

        <Text style={styles.id}>Post ID: {post.id}</Text>

        <Text style={styles.body}>{post.body}</Text>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#ffffff',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'gold',
  },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 12,
  },
  label: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    fontSize: 16,
    color: 'red',
    marginBottom: 12,
  },
  id: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: 'green',
  },
  body: {
    fontSize: 14,
    marginBottom: 20,
    lineHeight: 20,
  },
  backButton: {
    backgroundColor: 'green',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  backButtonText: {
    color: 'gold',
    fontWeight: 'bold',
  },
});
