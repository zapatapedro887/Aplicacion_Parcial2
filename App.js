import React from "react";
import EventsExample from "./screens/ExampleEvent";
import HomeScreen from "./screens/HomeScreen";
import Counter from "./screens/Counter";
import AboutMeScreen from "./screens/AboutMeScreen";
import FoodFavScreen from "./screens/FoodFavScreen";
import MoviesFavScreen from "./screens/MoviesFavScreen";
import { createComponentForStaticNavigation } from "@react-navigation/native-stack";
import AppNavigator from "./navigation/AppNavigator";
import { NavigationContainer } from "@react-navigation/native";

export default function App() {
  return (
  <NavigationContainer>
    <AppNavigator />
  </NavigationContainer>
  );
}
