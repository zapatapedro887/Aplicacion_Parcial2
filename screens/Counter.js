import React, { useState } from "react";
import {View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Counter({navigation}){
    const [count, setCount] = useState(0);
    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        setCount(count - 1);
    };

    const handleReset = () => {
        setCount(0);
    };

    return (
        <View Style={styles.container}>
            <Text style={styles.tittle}>contador</Text>
            <Text style={styles.value}>{count}</Text>
            <TouchableOpacity
                style={styles.button}
                onPress={handleIncrement}
            >
                <Text style={styles.buttonText}> Sumar </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={handleDecrement}
            >
                <Text style={styles.buttonText}> Restar </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ExampleEvent", {total: count})}
            >
                <Text style={styles.buttonText}> Enviar contador a Eventos </Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.button}
                onPress={handleReset}
            >
                <Text style={styles.buttonText}> reinciar </Text>
            </TouchableOpacity>

            <Text style={styles.hint}>aqui veremos estado (useState).</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("Home")}
            >
                <Text style={styles.buttonText}> Volver a Home </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {flex: 1, justifyContent: "center", padding: 24, backgroundColor: "#d400ff"},
    tittle: {fontSize: 24, fontWeight: "700", marginBottom: 12},
    value: {fontSize: 48, fontWeight: "800", marginBottom: 8},
    hint: {fontSize: 14, opacity: 0.6},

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