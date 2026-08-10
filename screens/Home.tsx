import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <SafeAreaView style={styles.center}><ActivityIndicator size="large" /><Text>Loading news...</Text></SafeAreaView>;
  if (error) return <SafeAreaView style={styles.center}><Text>Unable to load news. Check connection.</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Campus News</Text>
      </View>
      <View style={styles.subHeader}>
        <Text style={styles.headerSubtitle}>News List</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text numberOfLines={2}>{item.body}</Text>
            <TouchableOpacity 
              style={styles.btn} 
              onPress={() => navigation.navigate('NewsDetails', { post: item })}
            >
              <Text style={{ color: '#fff' }}>Read More</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
     flex: 1, 
     backgroundColor: '#fff' 
    },
  header: { 
    padding: 15,
    backgroundColor: '#0066cc',
    alignItems: 'center' 

},
    subHeader: {
        padding: 15,
    backgroundColor: '#3fcf3a',
    alignItems: 'center'
    },
  headerTitle: {
     color: '#fff', 
     fontSize: 18, 
     fontWeight: 'bold' 
    },
  headerSubtitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  center: {
     flex: 1, 
     justifyContent: 'center', 
     alignItems: 'center' 
    },
  card: { padding: 15, 
    borderBottomWidth: 1, 
    borderColor: '#ccc' 
},
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  btn: { backgroundColor: '#0066cc', padding: 8, marginTop: 8, borderRadius: 4, alignSelf: 'flex-start' }
});