import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text>Campus News</Text>
      <Text>DCIT 324 Mobile App Development</Text>
      <Text>Developed by: Godsway Ahortor</Text>
      <Text>Student ID: 22044184</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

