import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconText}>CN</Text>
        </View>
        <Text style={styles.eyebrow}>DCIT 324 PROJECT</Text>
        <Text style={styles.title}>Campus News</Text>
        <Text style={styles.heroText}>
          A simple mobile app for discovering the latest campus news.
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.cardTitle}>Application Information</Text>
        <View style={styles.divider} />
        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>Mobile Application Development</Text>
        <Text style={styles.label}>Developed by</Text>
        <Text style={styles.value}>Kuwornu Kojo Edem</Text>
        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>22013774</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e9f0f8',
    padding: 20,
  },
  hero: {
    backgroundColor: '#416b98',
    borderRadius: 22,
    padding: 24,
    marginTop: 12,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  iconText: {
    color: '#416b98',
    fontSize: 15,
    fontWeight: '800',
  },
  eyebrow: {
    color: '#dbeafe',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 10,
  },
  heroText: {
    fontSize: 16,
    color: '#eef6ff',
    lineHeight: 23,
  },
  infoBox: {
    marginTop: 22,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: '#d9e4ef',
  },
  cardTitle: {
    color: '#23496f',
    fontSize: 18,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#e4ebf2',
    marginVertical: 16,
  },
  label: {
    color: '#6b7e90',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: '#183b5b',
    marginTop: 3,
  },
});
