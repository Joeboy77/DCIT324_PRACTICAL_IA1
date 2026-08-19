import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors } from '../styles/theme';

export default function DetailsScreen({ route }) {
  const { post } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.idBadge}>Post #{post.id}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.body}>{post.body}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: colors.background, flexGrow: 1 },
  idBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentLight,
    color: colors.accent,
    fontSize: 12,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 14,
    overflow: 'hidden',
  },
  title: { fontSize: 20, fontWeight: '700', color: colors.text, marginBottom: 14 },
  body: { fontSize: 16, lineHeight: 24, color: colors.subtext },
});