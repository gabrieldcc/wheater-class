import { ScrollView, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetailsScreen({ route, navigation }) {
    const city = route?.params?.selectedCity?.cidade || 'Carregando...';
    const [selectedCity, setSelectedCity] = useState<any>(city);

    async function chooseCity(item: any) {
        setSelectedCity(item.cidade)
        await AsyncStorage.setItem('cidade', JSON.stringify(item));
        navigation.goBack()
    }

    return (
        <ScrollView style={{ backgroundColor: "#0b1221" }}>
            <View style={styles.screen}>
                <Text style={styles.mainCity}>{selectedCity ? selectedCity : "Carregando..."}</Text>

                <View style={styles.container}>
                    {capitaisBrasil.map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => chooseCity(item)}>
                            <View style={styles.linha}>
                                <Text style={styles.dia}>{item.cidade}</Text>
                                <Text style={styles.temp}>{item.estado}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: "#0b1221",
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    mainCity: {
        fontSize: 45,
        color: "#fff",
        fontWeight: "600",
    },
    container: {
        marginTop: 40,
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    linha: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 25,    // aumento do espaçamento interno vertical
        marginBottom: 12,       // aumento do espaçamento entre linhas
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    dia: {
        fontSize: 18,
        fontWeight: '500',
        color: '#fff',
    },
    temp: {
        fontSize: 16,
        color: '#fff',
    },
})

const capitaisBrasil = [
    { cidade: 'Aracaju', estado: 'SE', latitude: -10.9111, longitude: -37.0717 },
    { cidade: 'Belém', estado: 'PA', latitude: -1.4558, longitude: -48.4902 },
    { cidade: 'Belo Horizonte', estado: 'MG', latitude: -19.9167, longitude: -43.9345 },
    { cidade: 'Boa Vista', estado: 'RR', latitude: 2.8197, longitude: -60.6733 },
    { cidade: 'Brasília', estado: 'DF', latitude: -15.7939, longitude: -47.8828 },
    { cidade: 'Campo Grande', estado: 'MS', latitude: -20.4486, longitude: -54.6294 },
    { cidade: 'Cuiabá', estado: 'MT', latitude: -15.6010, longitude: -56.0974 },
    { cidade: 'Curitiba', estado: 'PR', latitude: -25.4296, longitude: -49.2713 },
    { cidade: 'Florianópolis', estado: 'SC', latitude: -27.5954, longitude: -48.5480 },
    { cidade: 'Fortaleza', estado: 'CE', latitude: -3.7172, longitude: -38.5433 },
    { cidade: 'Goiânia', estado: 'GO', latitude: -16.6869, longitude: -49.2648 },
    { cidade: 'João Pessoa', estado: 'PB', latitude: -7.1195, longitude: -34.8450 },
    { cidade: 'Macapá', estado: 'AP', latitude: 0.0389, longitude: -51.0664 },
    { cidade: 'Maceió', estado: 'AL', latitude: -9.6658, longitude: -35.7350 },
    { cidade: 'Manaus', estado: 'AM', latitude: -3.1190, longitude: -60.0217 },
    { cidade: 'Natal', estado: 'RN', latitude: -5.7945, longitude: -35.2110 },
    { cidade: 'Palmas', estado: 'TO', latitude: -10.1840, longitude: -48.3336 },
    { cidade: 'Porto Alegre', estado: 'RS', latitude: -30.0318, longitude: -51.2065 },
    { cidade: 'Porto Velho', estado: 'RO', latitude: -8.7608, longitude: -63.8999 },
    { cidade: 'Recife', estado: 'PE', latitude: -8.0476, longitude: -34.8770 },
    { cidade: 'Rio Branco', estado: 'AC', latitude: -9.9749, longitude: -67.8243 },
    { cidade: 'Rio de Janeiro', estado: 'RJ', latitude: -22.9068, longitude: -43.1729 },
    { cidade: 'Salvador', estado: 'BA', latitude: -12.9777, longitude: -38.5016 },
    { cidade: 'São Luís', estado: 'MA', latitude: -2.5297, longitude: -44.3028 },
    { cidade: 'São Paulo', estado: 'SP', latitude: -23.5505, longitude: -46.6333 },
    { cidade: 'Teresina', estado: 'PI', latitude: -5.0919, longitude: -42.8034 },
    { cidade: 'Vitória', estado: 'ES', latitude: -20.3155, longitude: -40.3128 },
];

