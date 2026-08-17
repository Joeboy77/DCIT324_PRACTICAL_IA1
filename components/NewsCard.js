import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CustomButton from './CustomButton';

export default function NewsCard({ title, body, onPress }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.body}>{body}</Text>
      <CustomButton title="Read More" onPress={onPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'gold',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
});
