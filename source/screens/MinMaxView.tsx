import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MinMaxView() {
  const dadosSemana = [
    { dia: 'Segunda', max: 30, min: 20 },
    { dia: 'Terça', max: 29, min: 19 },
    { dia: 'Quarta', max: 28, min: 18 },
    { dia: 'Quinta', max: 31, min: 21 },
    { dia: 'Sexta', max: 33, min: 22 },
    { dia: 'Sábado', max: 32, min: 21 },
    { dia: 'Domingo', max: 30, min: 20 },
  ];

  return (
    <View style={styles.container}>
      {dadosSemana.map((item, index) => (
        <View key={index} style={styles.linha}>
          <Text style={styles.dia}>{item.dia}</Text>
          <Text style={styles.temp}>{item.max}° / {item.min}°</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 40,         // um pouco mais de espaço no topo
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
});
