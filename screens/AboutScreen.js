import React from "react";

import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 24,
      backgroundColor: "white",
    },
    title: {
      fontSize: 26,
      fontWeight: "bold",
      marginBottom: 12,
    },
    info: {
      marginTop: 24,
    },
    label: {
      fontWeight: "bold",
      fontSize: 14,
      marginTop: 12,
      marginBottom: 4,
    },
    text: {
      fontSize: 16,
      marginBottom: 6,
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus News</Text>
      <Text style={styles.text}>DCIT 324</Text>
      <Text style={styles.text}>Mobile App Development</Text>
      <View style={styles.info}>
        <Text style={styles.label}>Developed By: </Text>
        <Text style={styles.text}>Nelly Elorm Adjo Amewu</Text>
        <Text style={styles.label}>Student ID: </Text>
        <Text style={styles.text}>22104665</Text>
      </View>
    </View>
  );
}