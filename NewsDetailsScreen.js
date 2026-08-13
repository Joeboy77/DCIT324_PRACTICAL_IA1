import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

export default function NewsDetailsScreen({ route, navigation }) {
  const { id, title, body } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>News Details</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{title}</Text>

        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.postId}>{id}</Text>

        <Text style={styles.label}>Body:</Text>
        <Text style={styles.body}>{body}</Text>
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e5e5e5",
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    color: "#888",
    marginTop: 12,
    fontWeight: "600",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginTop: 4,
    textTransform: "capitalize",
  },
  postId: {
    fontSize: 15,
    marginTop: 4,
  },
  body: {
    fontSize: 15,
    marginTop: 4,
    lineHeight: 22,
    color: "#333",
  },
  backButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
    marginBottom: 30,
  },
  backText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});
