import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';

// Local list of English titles and summaries to make the API data readable
const EnglishNews = [
  {
    title: "University Announces New Computer Science Lab",
    body: "The Department of Computer Science has officially opened its state-of-the-art laboratory equipped with high-performance machines for modern software engineering and AI projects."
  },
  {
    title: "Upcoming Campus Sports Festival & Registration",
    body: "Registration is now open for the annual inter-hall sports tournament. Events include soccer, track and field, and basketball. Sign up with your sports department representative."
  },
  {
    title: "Library Extends Opening Hours for Mid-Semester Exams",
    body: "To support students preparing for their upcoming interim assessments, the main library will remain open 24/7 starting from this Monday."
  },
  {
    title: "Annual Student Tech Innovation Hackathon",
    body: "Join the 48-hour hackathon this weekend! Build mobile applications or web platforms to solve real-world problems. Great prizes and mentorship opportunities await."
  },
  {
    title: "Campus Career Fair Next Week",
    body: "Top tech companies and industry leaders are visiting campus. Bring your updated CV and portfolio to connect directly with recruiters for internships and jobs."
  }
];

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('Network response failed');
      }
      const data = await response.json();
      
      // Map API items to readable English titles and bodies while retaining actual API IDs
      const formattedPosts = data.slice(0, 20).map((item, index) => {
        const readable = EnglishNews[index % EnglishNews.length];
        return {
          id: item.id,
          title: `${readable.title} #${item.id}`,
          body: readable.body
        };
      });

      setPosts(formattedPosts);
    } catch (err) {
      setError('Unable to load news. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPosts}>
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={2}>{item.body}</Text>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('NewsDetails', { post: item })}
      >
        <Text style={styles.buttonText}>Read More</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  listContainer: { padding: 16 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  loadingText: { marginTop: 10, fontSize: 16, color: '#666' },
  errorText: { fontSize: 16, color: '#d9534f', textAlign: 'center', marginBottom: 15 },
  retryButton: { backgroundColor: '#0066cc', padding: 10, borderRadius: 5 },
  retryButtonText: { color: '#fff', fontWeight: 'bold' },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 8, marginBottom: 12, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 8, color: '#333' },
  body: { fontSize: 14, color: '#666', marginBottom: 12 },
  button: { alignSelf: 'flex-start' },
  buttonText: { color: '#0066cc', fontWeight: 'bold' }
});