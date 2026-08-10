import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import theme from '../theme';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.subtitle}>DCIT 324</Text>
      <Text style={styles.subtitle}>Mobile Application Development</Text>
      <Text style={styles.sectionTitle}>Developed by:</Text>
      <Text style={styles.info}>Kosipa Alfred</Text>
      <Text style={styles.sectionTitle}>Student ID:</Text>
      <Text style={styles.info}>22140302</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textMuted,
    marginBottom: 6,
  },
  sectionTitle: {
    marginTop: 16,
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textLight,
  },
  info: {
    fontSize: 15,
    color: theme.colors.textLight,
    marginTop: 4,
  },
});
