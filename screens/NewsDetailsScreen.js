import {View, Text, Button, StyleSheet} from "react-native"

    export default function NewsDetailsScreen({navigation, route}){
        const {post} = route.params;
        return (
            <View style = {styles.container}>
                <Text style= {styles.heading}>NEWS DETAILS</Text>
                <View style = {styles.section}>
                    <Text style={styles.title}>Title: </Text>
                    <Text style={styles.text}>{post.title}</Text>
                </View>
                
                <Text style={styles.id}>Post ID: {post.id}</Text>
                <Text style= {styles.body}>{post.body}</Text>
                
                <Button
                    title="Back to news"
                    onPress={() => navigation.goBack()}
                />
            </View>
        )

    }


const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        marginTop: 60,
    },
    section: {
        marginBottom: 15,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 5,
    },
    text: {
        fontSize: 18,
    },
    id: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 20,
    },
    body: {
        fontSize: 17,
        lineHeight: 26,
        marginBottom: 30,
    },

});