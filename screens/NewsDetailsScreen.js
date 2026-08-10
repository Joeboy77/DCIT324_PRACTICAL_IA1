import React from 'react';
import { StyleSheet, Text, ScrollView, SafeAreaView } from 'react-native';
import {useRoute}  from '@react-navigation/native'
export default function NewsDetails(){
    const route = useRoute();

    const {id, title, body} = route.params || {};

  return(
    <SafeAreaView style= {styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>
            <Text style = {styles.postId}> Article Reference ID : {id}</Text>
            <Text style = {styles.title}> {title} </Text>
            <Text style = {styles.body}> {body} </Text>

        </ScrollView>
    </SafeAreaView>

  )
}


const styles = StyleSheet.create({
  container : {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
 
  contentContainer:{
    padding: 20
  },
  postId: {fontSize:12, color: 'black', marginBottom: 8},

title: {fontSize:12, color: 'black', marginBottom: 8},

body: {fontSize:12, color: 'black', marginBottom: 8},
 
});