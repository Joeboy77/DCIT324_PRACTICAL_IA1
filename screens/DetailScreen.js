import { Text, View } from "react-native";

export default function DetailScreen({ route }) {
  const news = route.params?.news;

  const containerStyle = {
    flex: 1,
    margin: 30,
    alignItems: "center",
    justifyContent: "center",
  };

  if (!news) {
    return (
      <View style={containerStyle}>
        <Text>No post to show</Text>
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      <Text>Title</Text>
      <Text>{news.title}</Text>

      <Text>Post ID: {news.id}</Text>

      <Text>{news.body}</Text>
    </View>
  );
}