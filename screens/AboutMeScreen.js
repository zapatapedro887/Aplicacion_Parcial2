import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function AboutMeScreen({navigation}) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Sobre mi</Text>
            <Text style={styles.subtitle}>Hola, soy un desarrollador de aplicaciones móviles con experiencia en React Native. Me apasiona crear aplicaciones intuitivas y funcionales que brinden una excelente experiencia de usuario.</Text>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Home")}
            >
                <Text style={styles.buttonText}>Volver a Home</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button1}
                onPress={() => navigation.navigate("MoviesFavScreen")}
            >
                <Text style={styles.buttonText}>Ir a Películas Favoritas</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.button2}
                onPress={() => navigation.navigate("FoodFavScreen")}
            >
                <Text style={styles.buttonText}>Ir a Comidas Favoritas</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "#d400ff",
        padding: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        textAlign: "center",
    },
    button: {
        marginTop: 16,
        backgroundColor: "#540773",
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 30,
        alignItems: "center",
    },
    button1: {
        marginTop: 16,
        backgroundColor: "#540773",
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 30,
        alignItems: "center",
    },
    button2: {
        marginTop: 16,
        backgroundColor: "#540773",
        paddingVertical: 12,
        paddingHorizontal: 10,
        borderRadius: 30,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
});