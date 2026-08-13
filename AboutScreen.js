import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>About</Text>

      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>

        <Text style={styles.line}>DCIT 324</Text>
        <Text style={styles.line}>Mobile Application Development</Text>

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>James</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>22045956</Text>
      </View>
    </View>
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
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e5e5",
  },
  appName: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },
  line: {
    fontSize: 15,
    color: "#333",
    marginBottom: 2,
  },
  label: {
    fontSize: 13,
    color: "#888",
    marginTop: 14,
    fontWeight: "600",
  },
  value: {
    fontSize: 15,
    marginTop: 2,
  },
});
