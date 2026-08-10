import { Text, View, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.appName}>Campus News</Text>
        <Text style={styles.course}>DCIT 324</Text>
        <Text style={styles.course}>Mobile Application Development</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Developed By</Text>
        <Text style={styles.value}>Nii Akwei Pappoe</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>22036344</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  appName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e40af",
    marginBottom: 8,
  },
  course: {
    fontSize: 14,
    color: "#6b7280",
  },
  divider: {
    height: 1,
    alignSelf: "stretch",
    backgroundColor: "#e5e7eb",
    marginVertical: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    color: "#111827",
    marginTop: 4,
  },
});
