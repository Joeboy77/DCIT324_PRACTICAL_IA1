import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function DetailsScreen({ route }) {
  const { title, body, id } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>NEWS DETAILS</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.id}>{id}</Text>

        <Text style={styles.label}>Content:</Text>
        <Text style={styles.body}>{body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4A90D9',
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 13,
    color: '#888',
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textTransform: 'capitalize',
  },
  id: {
    fontSize: 16,
    color: '#4A90D9',
    fontWeight: '600',
    marginBottom: 16,
  },
  body: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginBottom: 20,
  },
});