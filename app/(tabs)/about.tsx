import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.logo}>
        <Ionicons name="school" size={44} color="#2563eb" />
      </View>
      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.course}>DCIT 324 — Mobile Application Development</Text>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <View style={styles.infoIcon}>
            <Ionicons name="person-outline" size={20} color="#2563eb" />
          </View>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Developed by</Text>
            <Text style={styles.infoValue}>Christian</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <View style={styles.infoIcon}>
            <Ionicons name="card-outline" size={20} color="#2563eb" />
          </View>
          <View style={styles.infoTextContainer}>
            <Text style={styles.infoLabel}>Student ID</Text>
            <Text style={styles.infoValue}>10387654</Text>
          </View>
        </View>
      </View>

      <Text style={styles.note}>
        This app fetches the latest campus news posts from a public API and lets
        you read the full story for any headline that catches your eye.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 24,
    alignItems: "center",
    gap: 12,
  },
  logo: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: "#eff6ff",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    marginBottom: 4,
  },
  appName: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e293b",
  },
  course: {
    fontSize: 15,
    color: "#64748b",
    textAlign: "center",
    marginBottom: 12,
  },
  infoCard: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 16,
    gap: 12,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#eff6ff",
    alignItems: "center",
    justifyContent: "center",
  },
  infoTextContainer: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 13,
    color: "#64748b",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e293b",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
  },
  note: {
    fontSize: 14,
    lineHeight: 21,
    color: "#475569",
    textAlign: "center",
    marginTop: 8,
  },
});
