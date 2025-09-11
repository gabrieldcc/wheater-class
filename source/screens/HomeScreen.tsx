import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import MinMaxView from "./MinMaxView";
import getWeather from "../services/weather";
import { WeatherData } from "../types/weather";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from '@react-navigation/native';

export default function HomeScreen({ navigation }) {

    const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
    const [selectedCity, setSelectedCity] = useState<any>({
        cidade: 'São Paulo',
        estado: 'SP',
        latitude: -23.5505,
        longitude: -46.6333,
    });

    useEffect(() => {
        if (!selectedCity) return;

        async function fetchWeather() {
            const data = await getWeather(selectedCity.latitude, selectedCity.longitude);
            if (data) setWeatherData(data);
        }

        fetchWeather();
    }, [selectedCity]);

    useFocusEffect(
        React.useCallback(() => {
            async function carregarCidade() {
                const jsonCidade = await AsyncStorage.getItem('cidade');
                if (jsonCidade) {
                    const cidadeObj = JSON.parse(jsonCidade);
                    setSelectedCity(cidadeObj);
                }
            }
            carregarCidade();
        }, [])
    );

    if (!weatherData) {
        return (
            <View style={styles.loading}>
                <Text style={{ color: '#fff' }}>Carregando...</Text>
            </View>
        );
    }

    const city = weatherData.name;
    const temp = Math.round(weatherData.main.temp);
    const tempMax = Math.round(weatherData.main.temp_max);
    const tempMin = Math.round(weatherData.main.temp_min);
    const condition = weatherData.weather[0].main;
    const description = weatherData.weather[0].description;
    const visibility = weatherData.visibility;
    const windSpeed = weatherData.wind.speed;

    return (
        <ScrollView>
            <View style={styles.screen}>
                <TouchableOpacity onPress={() => navigation.navigate('Detalhes', { selectedCity })}>
                    <View style={styles.header}>
                        <Text style={styles.city}>{selectedCity.cidade}</Text>
                        <Text style={styles.temp}>{temp}</Text>
                        <Text style={styles.condition}>{condition}</Text>
                        <Text style={styles.subCondition}>{description}</Text>
                        <View style={styles.minMaxContainer}>
                            <Text style={styles.minMaxText}>{tempMax}</Text>
                            <Text style={styles.minMaxText}>{tempMin}</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                <View style={styles.infoContainer}>
                    <Text style={styles.infoText}>Visibilidade: {visibility}</Text>
                    <Text style={styles.infoText}>Velocidade do vento: {windSpeed}</Text>
                </View>

                <MinMaxView />

                <View style={styles.blankContainer} />

            </View>
        </ScrollView >
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#0b1221",
        paddingTop: 60,
        paddingHorizontal: 20,
    },
    header: {
        alignItems: "center",
        marginBottom: 30,
    },
    city: {
        fontSize: 45,
        color: "#fff",
        fontWeight: "600",
    },
    temp: {
        fontSize: 90,
        color: "#fff",
        fontWeight: "200",
        marginVertical: 5,
    },
    condition: {
        fontSize: 32,
        color: "#d0d4db",
        fontWeight: "400",
    },
    subCondition: {
        fontSize: 16,
        color: "#a9adb5",
        marginBottom: 15,
    },
    minMaxContainer: {
        flexDirection: "row",
        gap: 20,
        marginTop: 10,
    },
    minMaxText: {
        color: "#d0d4db",
        fontSize: 16,
    },
    infoContainer: {
        backgroundColor: "rgba(255,255,255,0.1)",
        borderRadius: 20,
        padding: 15,
        marginHorizontal: 10,
    },
    infoText: {
        color: "#fff",
        fontSize: 16,
        textAlign: "center",
        marginBottom: 5,
    },
    blankContainer: {
        height: 200
    }
});
