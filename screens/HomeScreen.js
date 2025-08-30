import { View, ScrollView, Text, Button, StyleSheet, Image } from 'react-native';

const HomeScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Image
                    source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                    style={styles.logo}
                    resizeMode="contain"
                />
                <Text style={styles.welcome}>Welcome to the Home Screen!</Text>
                <Button
                    title="Go Back to Login"
                    onPress={() => navigation.navigate('Login')}
                />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        alignItems: 'center',
        justifyContent: 'center',
        flexGrow: 1,
        padding: 20,
    },
    logo: {
        width: 200,
        height: 100,
        marginBottom: 30,
    },
    welcome: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
});

export default HomeScreen;