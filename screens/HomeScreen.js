import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function HomeScreen({navigation}) {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ExampleEvent", {nombre: "Durango"})}
            >
                <Text style={styles.buttonText}>Ir a Eventos</Text>
            </TouchableOpacity>
                
            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Counter")}
            >
                <Text style={styles.buttonText}>Ir a Contador</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("AboutMeScreen")}
            >
                <Text style={styles.buttonText}>Ir a Sobre mi</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Suplementos alimenticios</Text>
            <Text style={styles.subtitle}>Esta app es sobre suplementos alimenticios para estar fuerte</Text>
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
        fontSize: 20,
        textAlign: "center",
    },
    button: {
        marginTop: 16,
        backgroundColor: "#540773",
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
    },
});
