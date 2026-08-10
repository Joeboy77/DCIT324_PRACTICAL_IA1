import { StyleSheet, Text, View } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function DetailsScreen() {
  const route = useRoute();
  const { item } = route.params || {};
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>POST ID: {item?.id}</Text>
      <Text style={styles.heading}>Title: {item.title}</Text>
      <Text>{item.body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0000ff",
  },
});
