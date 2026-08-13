import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";

export default function DetailsScreen({ route }) {
  const { item } = route.params || {};

  if (!item) {
    return (
      <View>
        <Text>No items to display!</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>News Details</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.label}>POST ID: {item.id}</Text>
        <Text style={styles.label}>Content:</Text>
        <Text style={styles.body}>{item.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 15 },
  header: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  label: { fontSize: 19, fontWeight: "bold", color: "#888", marginTop: 10 },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#333",
    marginTop: 4,
    textTransform: "capitalize",
  },
  body: { fontSize: 25, color: "#444", marginTop: 6, lineHeight: 30 },
});
