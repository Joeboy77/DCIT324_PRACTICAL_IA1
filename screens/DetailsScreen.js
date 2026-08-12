import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function DetailsScreen({ route, navifation }) {
  const  post  = route.praams?.post;

  if (!post) {
    return (
        <View style={styles.container}>
            <Text>No post selected</Text>
        </View>
    );
  }
    return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.postId}>Post ID: {post.id}</Text>
      <Text style={styles.body}>{post.body}</Text>

      <TouchableOpacity style={styles.dutton} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonText}>Back to Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    postId: {
        fontSize: 14,
        color: '#888',
        marginBottom: 16,
    },
    body: {
        fontSize: 16,
        lineHeight: 24,
    },
    button: {
        marginTop: 24,
        backgroundColor: '#0074FF',
        padding: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold'
    },
});