import { ScrollView, Text, View, StyleSheet } from "react-native";

export default function DetailScreen({ route }) {
  const news = route.params?.news;

  if (!news) {
    return (
      <View style={styles.centered}>
        <Text style={styles.muted}>No post to show</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.card}>
        <Text style={styles.label}>Title</Text>
        <Text style={styles.title}>{news.title}</Text>

        <Text style={styles.meta}>Post ID: {news.id}</Text>

        <Text style={styles.body}>{news.body}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f4f6",
  },
  content: {
    padding: 16,
  },
  centered: {
    flex: 1,
    backgroundColor: "#f3f4f6",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 12,
  },
  meta: {
    fontSize: 13,
    color: "#1e40af",
    marginBottom: 16,
  },
  body: {
    fontSize: 15,
    color: "#374151",
    lineHeight: 22,
  },
  muted: {
    fontSize: 15,
    color: "#6b7280",
  },
});
