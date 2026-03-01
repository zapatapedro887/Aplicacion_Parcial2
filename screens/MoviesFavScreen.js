import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function FoodFavScreen({navigation}){
    return (
        <View style={styles.container}>
        <Text style={styles.subtitle}>Acontinuacion mis peliculas favoritas</Text>
            <Image source={require("../assets/batman.jpg")} style={styles.foodImage} />
            <Text style={styles.foodName}>Batman </Text>

            <Image source={require("../assets/dragon.jpg")} style={styles.foodImage} />
            <Text style={styles.foodName}>Como entrenar a tu dragon</Text>

            <Image source={require("../assets/Rango.jpg")} style={styles.foodImage} />
            <Text style={styles.foodName}>Rango</Text>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("AboutMeScreen")}
            >
                <Text style={styles.buttonText}> sobre mi </Text>
            </TouchableOpacity>
                
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#d400ff"
    },
    subtitle: {
        fontSize: 30,
        marginBottom: 20,
        textAlign: "center"
    },
    foodItem: {
        marginBottom: 20,
        alignItems: "center"
    },
    foodImage: {
        width: 350,
        height: 100,
        borderRadius: 10,
        marginBottom: 10
    },
    foodName: {
        fontSize: 25,
        fontWeight: "bold"
    },
    button: {
        marginTop: 50,
        backgroundColor: "#540773",
        paddingVertical: 12,
        paddingHorizontal: 50,
        borderRadius: 10,
        alignItems: "center",
      },
    buttonText: {
        color: "#fff",
        fontWeight: "700",
        fontSize: 16,
      },
});