import { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity} from 'react-native';

export default function HomeScreen({ navigation}) {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      return response.json();
    })
    .then((data) => {
      setPosts(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);
  
if (loading) {
    return (
        <View style={styles.centered}>
            <Text>Loading news...</Text>
        </View>
    )
}

if (error) {
  return (
    <View style={styles.centered}>
      <Text>Unable to load news.</Text>
      <Text>Please check your internet connection.</Text>
    </View>
  );
}

return (
    <View style={styles.container}>
        <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
            <TouchableOpacity
             style={styles.card}
             onPress={() => navigation.navigate('Details', { post: item})}
             >
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.body}>{item.body.substring(0, 80)}</Text>
             </TouchableOpacity>
            )}
        />
      </View>
);
}
const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    padding: 10,
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  body: {
    fontSize: 14,
    color: '#555',
  },
});
