import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchPosts() {
      try {
        const response = await fetch(POSTS_URL);

        if (!response.ok) {
          throw new Error('Unable to retrieve posts.');
        }

        const data = await response.json();

        if (isMounted) {
          setPosts(data);
        }
      } catch (requestError) {
        if (isMounted) {
          setError(requestError.message);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPosts();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.centeredContainer}>
        <ActivityIndicator size="large" color="#0066CC" />
        <Text style={styles.loadingText}>Loading news...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.heading}>Latest News</Text>
        <Text style={styles.subheading}>Select a post to read more.</Text>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Read ${item.title}`}
            onPress={() => navigation.navigate('NewsDetails', { post: item })}
            style={({ pressed }) => [styles.newsItem, pressed && styles.pressedItem]}
          >
            <Text style={styles.newsTitle}>{item.title}</Text>
            <Text style={styles.newsBody} numberOfLines={2}>
              {item.body}
            </Text>
            <Text style={styles.readMore}>Read more</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function AboutScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.aboutContainer}>
        <Text style={styles.heading}>About</Text>
        <Text style={styles.aboutText}>
          This basic news application retrieves posts from JSONPlaceholder using the
          JavaScript fetch API.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function NewsDetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.detailsContainer}>
        <Text style={styles.postId}>Post ID: {post.id}</Text>
        <Text style={styles.detailsTitle}>{post.title}</Text>
        <Text style={styles.detailsBody}>{post.body}</Text>
      </View>
    </SafeAreaView>
  );
}

function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: styles.navigationHeader,
        headerTitleStyle: styles.navigationTitle,
        tabBarActiveTintColor: '#0066CC',
        tabBarInactiveTintColor: '#666666',
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="MainTabs"
          component={BottomTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="NewsDetails"
          component={NewsDetailsScreen}
          options={{ title: 'News Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centeredContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#FFFFFF',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#333333',
  },
  errorText: {
    fontSize: 16,
    color: '#CC0000',
    textAlign: 'center',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 10,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  subheading: {
    marginTop: 4,
    fontSize: 14,
    color: '#666666',
  },
  list: {
    padding: 16,
    paddingTop: 6,
  },
  newsItem: {
    marginBottom: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    backgroundColor: '#F8F8F8',
  },
  pressedItem: {
    backgroundColor: '#E8F2FF',
  },
  newsTitle: {
    marginBottom: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222',
  },
  newsBody: {
    fontSize: 14,
    lineHeight: 20,
    color: '#555555',
  },
  readMore: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0066CC',
  },
  aboutContainer: {
    flex: 1,
    padding: 20,
  },
  aboutText: {
    marginTop: 12,
    fontSize: 16,
    lineHeight: 24,
    color: '#444444',
  },
  detailsContainer: {
    flex: 1,
    padding: 20,
  },
  postId: {
    marginBottom: 12,
    fontSize: 14,
    color: '#0066CC',
  },
  detailsTitle: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#CCCCCC',
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  detailsBody: {
    fontSize: 17,
    lineHeight: 26,
    color: '#444444',
  },
  navigationHeader: {
    backgroundColor: '#F2F2F2',
  },
  navigationTitle: {
    fontSize: 18,
  },
  tabLabel: {
    fontSize: 13,
  },
});
