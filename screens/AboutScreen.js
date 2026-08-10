import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus News</Text>

      <Text style={styles.text}>
        DCIT 324
      </Text>

      <Text style={styles.text}>
        Mobile Application Development
      </Text>

      <Text style={styles.text}>
        Developed by: Hillary
      </Text>

      <Text style={styles.text}>
        Student ID: 22047762
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },

  text: {
    fontSize: 18,
    marginBottom: 10,
  },
});