import React from "react";
import { View, Text, StyleSheet, Button, TouchableOpacity, Alert } from "react-native";

export default function EventsExample({navigation, route }) {
    const handlePress = () => {
        alert("Botón presionado");
    };
    const { nombre } = route.params;
    const total  = route.params?.total;
    const handleShowData = () => {
        Alert.alert(  "Datos recibidos∖nContador: ${total}");
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Ejemplo de Eventos</Text>
            <Text style={styles.text}>Hola, {nombre} </Text>
            {total !== undefined && (
                <Text style={styles.text}>Contador recibido: {total}</Text>
            )}
            <TouchableOpacity style={styles.boton} onPress={handleShowData}>
                <Text style={styles.botonText}>mostrar datos en Alert</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.boton}
                onPress={() => navigation.navigate("Home")}
            >
                <Text style={styles.boton}>Volver a Home</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 20,
        backgroundColor: "#d400ff",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 20,
        textAlign: "center",
    },
    boton: {
        marginTop: 20,
        color: "#fff",
        backgroundColor: "#880ec0",
        padding: 10,
        borderRadius: 5,
        textAlign: "center",
    },
});