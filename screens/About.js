import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { getPosts } from '../api/api';

const About = () => {
  return (
    <View>
      
      <Text style={styles.heading}>CAMPUS NEWS</Text>
      <Text style={styles.text}>DCIT 324</Text>
      <Text style={styles.text}>MOBILE APPLICATION DEVELOPMENT</Text>
      <Text style={styles.designed}>Designed and developed by:</Text>
      <Text style={styles.text}>Name: JULIANA KAMENTIERE</Text>
      <Text style={styles.text}>Student ID: 22032091</Text>

    </View>
  )
   
  
}

export default About

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
    color: '#333',  
},

heading: {
  fontSize: 24,
  fontWeight: '700',  
  },

  designed :{
fontSize: 16,
fontWeight: '700',
fontStyle: 'italic',
  },
})