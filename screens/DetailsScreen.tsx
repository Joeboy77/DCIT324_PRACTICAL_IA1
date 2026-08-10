import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';


export default function DetailsScreen({ route, navigation }) {
  const { post } = route.params || {};

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>NEWS DETAILS</Text>
      
      <View style={styles.card}>
        <Text style={styles.label}>Post ID:</Text>
        <Text style={styles.value}>{post?.id}</Text>

        <Text style={styles.label}>Title:</Text>
        <Text style={styles.title}>{post?.title}</Text>

        <Text style={styles.label}>Body:</Text>
        <Text style={styles.body}>{post?.body}</Text>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f5f5f5', flexGrow: 1 },
  header: { fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#0066cc' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 8, elevation: 2, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#888', marginTop: 10 },
  value: { fontSize: 16, color: '#333', marginBottom: 5 },
  title: { fontSize: 18, fontWeight: 'bold', color: '#222', marginTop: 2, textTransform: 'capitalize' },
  body: { fontSize: 15, color: '#444', lineHeight: 22, marginTop: 5 },
  backButton: { backgroundColor: '#0066cc', padding: 12, borderRadius: 6, alignItems: 'center' },
  backButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});