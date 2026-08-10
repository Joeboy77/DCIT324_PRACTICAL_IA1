import React from "react";

import { View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: "white"
    },
    heading: {
      fontSize: 24,
      fontWeight: "bold",
      marginBottom: 24
    },
    label: {
      fontSize: 14,
      fontWeight: "bold",
      marginBottom: 5
    },
    title: {
      fontSize: 20,
      marginBottom: 16
    },
    id: {
      fontSize: 14,
      marginBottom: 20
    },
    body: {
      fontSize: 16,
      lineHeight: 24
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>NEWS DETAILS</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.id}>ID: {post.id}</Text>
      <Text style={styles.label}>Story</Text>
      <Text style={styles.body}>{post.body}</Text>
    </View>
  );
}