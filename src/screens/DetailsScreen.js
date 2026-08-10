import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

const NewsDetailsScreen = ({ route }) => {
  const { post } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.label}>
          CAMPUS NEWS
        </Text>

        <Text style={styles.title}>
          {post.title}
        </Text>

        <Text style={styles.postId}>
          News ID: {post.id}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.body}>
          {post.body}
        </Text>

      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },

  content: {
    padding: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    lineHeight: 34,
    color: '#1a1a1a',
  },

  postId: {
    fontSize: 14,
    color: '#777777',
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: '#dddddd',
    marginVertical: 20,
  },

  body: {
    fontSize: 17,
    lineHeight: 28,
    color: '#333333',
  },
});

export default NewsDetailsScreen;