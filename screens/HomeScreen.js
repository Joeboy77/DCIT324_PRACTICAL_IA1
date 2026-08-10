import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
  Switch
} from 'react-native';

const englishTitles = [
  "New Library Hours Announced for Exam Week",
  "Campus Cafeteria Introduces Healthy Meal Plans",
  "Annual Sports Meet Registration Opens This Monday",
  "Student Union Elections: Candidate Debate Scheduled",
  "Science Lab Receives Major Equipment Upgrade",
  "Guest Lecture: Career Opportunities in Mobile App Development",
  "On-Campus Recruitment Drive for Tech Graduates",
  "New Free Wi-Fi Hotspots Installed Across Dormitories",
  "Art Exhibition Showcases Talented Student Works",
  "Community Service Day: Volunteers Needed This Saturday"
];

const englishBodies = [
  "To help students prepare for the upcoming final examinations, the main campus library will remain open 24/7 starting this Monday. Quiet study areas and group discussion rooms will be available throughout the night. Refreshments will be served at midnight.",
  "The campus cafeteria is launching a new menu focusing on organic, locally sourced, and healthy options. Students can now choose from various vegan, gluten-free, and high-protein meals. Monthly meal pass discounts are available at the main counter.",
  "Get ready for the annual inter-departmental sports championship! Registration for track, basketball, soccer, and tennis events is now officially open. All students are encouraged to register at the sports complex office before Friday.",
  "The Student Union is hosting the official candidate debate this Thursday at the main auditorium. Come and hear the candidates present their manifestos and answer questions regarding campus facilities, student welfare, and activities.",
  "The department of science has officially upgraded its primary research laboratory with state-of-the-art spectrometers and analysis software. This upgrade will benefit senior research students and faculty working on advanced research projects.",
  "Join us for an inspiring guest lecture by industry leaders on the future of mobile app development and cross-platform frameworks. The seminar will cover React Native, Expo, and career paths in software engineering. Q&A session to follow.",
  "Top-tier tech firms are visiting the campus next week for a major recruitment drive. Graduating students from computer science and engineering departments are requested to submit their updated resumes to the placement cell by Wednesday.",
  "We are pleased to announce the completion of the new high-speed Wi-Fi infrastructure project. New hotspots have been installed in all hostels, the student center, and outdoor study parks. Students can log in using their student portals.",
  "The department of fine arts is hosting its annual student exhibition. Come and view outstanding paintings, sculptures, and digital media creations made by our talented students. The gallery is open daily from 9 AM to 5 PM.",
  "Join the campus community service club for a cleanup and tutoring event at the local neighborhood center this Saturday. Transportation and lunch will be provided for all student volunteers. Register online to secure your spot."
];

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEnglish, setIsEnglish] = useState(true);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError('Unable to load news.\nPlease check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const getProcessedPost = (post) => {
    if (!isEnglish) return post;
    const index = (post.id - 1) % englishTitles.length;
    return {
      ...post,
      title: englishTitles[index],
      body: englishBodies[index]
    };
  };

  const renderPostItem = ({ item }) => {
    const processedPost = getProcessedPost(item);
    const bodyPreview = processedPost.body.length > 80 ? `${processedPost.body.substring(0, 80)}...` : processedPost.body;

    return (
      <View style={styles.postCard}>
        <Text style={styles.postTitle} numberOfLines={2}>
          {processedPost.title}
        </Text>
        <Text style={styles.postBody}>
          {bodyPreview}
        </Text>
        <TouchableOpacity
          style={styles.readMoreButton}
          onPress={() => navigation.navigate('Details', { post: processedPost })}
        >
          <Text style={styles.readMoreText}>Read More →</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.headerTitle}>CAMPUS NEWS</Text>
            <Text style={styles.headerSubtitle}>Stay updated with the latest stories</Text>
          </View>
          <View style={styles.toggleContainer}>
            <Text style={styles.toggleLabel}>{isEnglish ? 'EN' : 'LA'}</Text>
            <Switch
              value={isEnglish}
              onValueChange={setIsEnglish}
              trackColor={{ false: '#767577', true: '#007bff' }}
              thumbColor={isEnglish ? '#fff' : '#f4f3f4'}
            />
          </View>
        </View>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Loading news...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchPosts}>
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderPostItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1a1a1a',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6c757d',
    marginTop: 4,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f3f5',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  toggleLabel: {
    marginRight: 6,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#495057',
  },
  listContainer: {
    padding: 16,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#212529',
    lineHeight: 24,
    textTransform: 'capitalize',
  },
  postBody: {
    fontSize: 14,
    color: '#495057',
    marginTop: 10,
    lineHeight: 20,
  },
  readMoreButton: {
    marginTop: 15,
    alignSelf: 'flex-start',
    backgroundColor: '#e7f1ff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  readMoreText: {
    color: '#007bff',
    fontWeight: '600',
    fontSize: 14,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6c757d',
    fontWeight: '500',
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 10,
  },
  errorText: {
    fontSize: 16,
    color: '#dc3545',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#007bff',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
