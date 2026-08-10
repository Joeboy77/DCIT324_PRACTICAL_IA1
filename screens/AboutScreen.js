import { StyleSheet, View, Text, Button, Alert } from "react-native";

export default function About(){
  return(
    <View style = {styles.container}>
      <Text style = {styles.text}>Campus News</Text>
      <Text style = {styles.text}>DCIT 324</Text>
      <Text style = {styles.text}>Mobile Application Development</Text>

      <Text style = {styles.text}>Developed by:</Text>
      <Text style = {styles.text}>Dominic Fatonade</Text>

      <Text style = {styles.text}>Student ID :</Text>
       <Text style = {styles.text}>22121992</Text>







   
    </View>
  )
}


const styles = StyleSheet.create({
  container : {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    color: 'black',
    marginBottom: 40
  },
});