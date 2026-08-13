import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>
      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.course}>DCIT 324</Text>
        <Text style={styles.subText}>Mobile Application Development</Text>

        <View style={styles.divider}/>

        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.infoText}>Charles Akutta</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.infoText}>11334923</Text>

        <Text style={styles.label}>Date Created:</Text>
        <Text style={styles.infoText}>August 12, 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
    justifyContent: "center",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
  },
  appName: { fontSize: 20, fontWeight: "bold", color: "#0066cc" },
  course: { fontSize: 16, fontWeight: "600", marginTop: 5 },
  subText: { fontSize: 14, color: "#666", marginTop: 2 },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    width: "100%",
    marginVertical: 15,
  },
  label: { fontSize: 12, color: "#888", marginTop: 8 },
  infoText: { fontSize: 16, fontWeight: "bold", color: "#333" },
});
