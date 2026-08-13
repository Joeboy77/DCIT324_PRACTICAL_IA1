import React from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <StatusBar style="dark" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.headerTitle}>ABOUT</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>HZ</Text>
          </View>

          <Text style={styles.appName}>Campus News</Text>
          <Text style={styles.appSub}>DCIT 324 Practical IA 1</Text>

          <View style={styles.infoSection}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Developed By</Text>
              <Text style={styles.infoValue}>Hubert Zonyra</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Student ID</Text>
              <Text style={styles.infoValue}>22167843</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Course Code</Text>
              <Text style={styles.infoValue}>DCIT 324</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Course Title</Text>
              <Text style={styles.infoValue}>
                Mobile Application Development
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Framework</Text>
              <Text style={styles.infoValue}>React Native + Expo</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    padding: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 20,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#122a0f",
    letterSpacing: 2,
    marginBottom: 8,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#258a1e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: "800",
    color: "#ffffff",
  },
  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 4,
  },
  appSub: {
    fontSize: 14,
    fontWeight: "600",
    color: "#25eb35",
    marginBottom: 24,
  },
  infoSection: {
    width: "100%",
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    paddingTop: 16,
  },
  infoRow: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#688b64",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1e3b1e",
  },
});
