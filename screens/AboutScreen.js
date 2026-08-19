import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>ABOUT</Text>
      <View style={styles.accentLine} />

      <Text style={styles.appName}>Campus News</Text>
      <Text style={styles.course}>DCIT 324</Text>
      <Text style={styles.description}>Mobile Application Development</Text>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Developed by:</Text>
        <Text style={styles.value}>Emmanuel Akpalu</Text>

        <Text style={styles.label}>Student ID:</Text>
        <Text style={styles.value}>11340703</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  header: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 8 },
  accentLine: { width: 40, height: 3, backgroundColor: colors.accent, borderRadius: 2, marginBottom: 20 },
  appName: { fontSize: 24, fontWeight: '800', color: colors.accent, marginBottom: 4 },
  course: { fontSize: 16, color: colors.subtext, marginBottom: 4 },
  description: { fontSize: 14, color: colors.subtext, marginBottom: 24 },
  infoBlock: { alignItems: 'center' },
  label: { fontSize: 14, color: colors.text, marginTop: 10 },
  value: { fontSize: 16, fontWeight: '600', color: colors.accent },
});