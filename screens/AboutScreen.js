import {Text, View, StyleSheet} from "react-native"

export default function AboutScreen(){
    return(
        <View style = {styles.container}>
            <Text style = {styles.title}>ABOUT</Text>

            <Text style = {styles.subtitle}>Campus News</Text>
                <Text style={styles.header}>DCIT 324</Text>
                <Text style={styles.text}>Mobile Application Development</Text>

                <Text style={styles.header}>Developed by:</Text>
                <Text style={styles.text}>Felicity Dzidzorli Zanu-Tsikata</Text>

                <Text style={styles.header}>Student ID:</Text>
                <Text style={styles.text}>22019132</Text>
        </View>

    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#5375b3',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    text: {
        fontSize: 16,
        marginBottom: 15,
    },
    header: {
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
    },
});