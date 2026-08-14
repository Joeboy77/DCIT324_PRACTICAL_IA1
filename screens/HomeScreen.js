import {View, Text, TextInput, Button, StyleSheet,FlatList} from "react-native";
import {useState, useEffect} from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export default function HomeScreen({navigation}){
    const [posts, setPost] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getPosts = async() => {
            try{
                const response = await fetch(API_URL);
                if(!response.ok){
                    throw new Error(`HTTP ${response.status}`)
                }
                const data = await response.json();
                setPost(data);
            }
            catch(error){
                console.log(error.message);
                setError(error.message);
            }
            finally{
                setLoading(false);
            }
        }
        getPosts();
    }, []);
    if(loading){
        return <Text>Loading news.....</Text>
    }
    if(error){
        return <Text>{error}</Text>
    }

    return(
        <View style = {styles.container}>
            <Text style={styles.heading}>
                CAMPUS NEWS
            </Text>
        <FlatList
            data={posts}
            keyExtractor={(item) => String(item.id)}
            renderItem={({item}) => (
                <View>
                    <Text style={styles.title}>[{item.title}]</Text>
                    <Text>{item.body}</Text>
                     <Button
                        title="Read more"
                        onPress={() => navigation.navigate("NewsDetails", 
                            {post: item}
                        )}
                    />
                </View>
            )}
            
        />

        </View>           
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        paddingHorizontal: 15,
    },

    title: {
        fontWeight: "bold",
        fontSize: 20,
        marginBottom: 10,
    },
    heading: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop:10,
        marginBottom: 20,
        textAlign: "center",
    },
});
