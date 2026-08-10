import React, { useEffect, useState, useContext } from 'react';
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LanguageContext from '../context/LanguageContext';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { language, toggleLanguage, t } = useContext(LanguageContext);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setError(null);
      })
      .catch((fetchError) => {
        setError('unableToLoad');
        console.error(fetchError);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const renderPost = ({ item }) => (
    <TouchableOpacity style={styles.postCard} onPress={() => navigation.navigate('Details', { post: item })}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postBody}>{item.body.length > 120 ? `${item.body.slice(0, 120)}...` : item.body}</Text>
      <Text style={styles.readMore}>{t('tapToReadMore')}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.titleRow}>
        <Text style={styles.screenTitle}>{t('campusNews')}</Text>
        <View style={styles.titleRightGroup}>
          <TouchableOpacity
            style={styles.smallButton}
            onPress={() => {
              // If HomeScreen is inside a stack nested in the tab navigator,
              // navigate to the parent tab named 'About'.
              const parentNav = navigation.getParent && navigation.getParent();
              if (parentNav && parentNav.navigate) {
                parentNav.navigate('About');
              } else {
                navigation.navigate('About');
              }
            }}
          >
            <Text style={styles.smallButtonText}>About</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.smallButton, { marginLeft: 8 }]}
            onPress={() => {
              if (posts && posts.length > 0) {
                navigation.navigate('Details', { post: posts[0] });
              }
            }}
          >
            <Text style={styles.smallButtonText}>Open 1st</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.langToggle, { marginLeft: 8 }]} onPress={toggleLanguage}>
            <Text style={styles.langText}>{language === 'en' ? 'EN' : 'FR'}</Text>
          </TouchableOpacity>
        </View>
      </View>
      {loading && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#1d4ed8" />
          <Text style={styles.statusText}>{t('loadingNews')}</Text>
        </View>
      )}
      {error && !loading && (
        <View style={styles.centered}>
          <Text style={[styles.statusText, styles.errorText]}>{t(error)}</Text>
        </View>
      )}
      {!loading && !error && (
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderPost}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 8,
  },
  titleRightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  smallButton: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  smallButtonText: {
    color: '#0f172a',
    fontWeight: '600',
  },
  langToggle: {
    backgroundColor: '#e6eefc',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
  },
  langText: {
    color: '#1d4ed8',
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  postCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  postBody: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
  readMore: {
    marginTop: 12,
    color: '#1d4ed8',
    fontWeight: '600',
  },
  separator: {
    height: 12,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statusText: {
    marginTop: 12,
    fontSize: 16,
    color: '#334155',
    textAlign: 'center',
  },
  errorText: {
    color: '#b91c1c',
  },
});
