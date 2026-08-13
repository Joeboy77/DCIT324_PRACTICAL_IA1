//newsdetails

import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

const NewsDetails = ({ route }) => {
  const post = route?.params?.post ?? {};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>News Details</Text>
      <View style={styles.detailBox}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{post.title ?? 'No title available'}</Text>

        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.id}>{post.id ?? 'Unknown'}</Text>

        <Text style={styles.label}>Body:</Text>
        <Text style={styles.body}>{post.body ?? 'No content available.'}</Text>
      </View>
    </SafeAreaView>
  );
};

export default NewsDetails;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  detailBox: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555',
    marginTop: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
    color: '#111',
  },
  id: {
    fontSize: 16,
    marginTop: 4,
    color: '#333',
  },
  body: {
    fontSize: 16,
    lineHeight: 22,
    marginTop: 8,
    color: '#333',
  },
});