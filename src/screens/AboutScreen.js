import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

const AboutScreen = () => {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Campus News
      </Text>

      <Text style={styles.subtitle}>
        DCIT 324 IA
      </Text>

      <Text style={styles.course}>
        Mobile Application Development
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Name:
        </Text>

        <Text style={styles.value}>
          ADDO MICHAEL OBIRI
        </Text>

        <Text style={styles.label}>
          Student ID:
        </Text>

        <Text style={styles.value}>
          22182561
        </Text>

      </View>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#328b32',
  },

  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 8,
  },

  course: {
    fontSize: 16,
    color: '#666666',
    marginTop: 5,
  },

  card: {
    width: '100%',
    backgroundColor: '#ffffff',
    padding: 20,
    marginTop: 30,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
  },

  label: {
    fontSize: 14,
    color: '#777777',
    marginTop: 10,
  },

  value: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
    color: '#222222',
  },
});

export default AboutScreen;