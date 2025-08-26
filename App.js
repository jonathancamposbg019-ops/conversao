import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';

export default function App() {
  const [valor, setValor] = useState('');
  const [resultado, setResultado] = useState('');

  const converter = (tipo) => {
    const numero = parseFloat(valor);
    if (isNaN(numero)) {
      setResultado('Por favor, insira um valor válido.');
      return;
    }

    let res = '';
    switch (tipo) {
      case 'metrosCentimetros':
        res = `${numero} metros = ${numero * 100} centímetros`;
        break;
      case 'kmMetros':
        res = `${numero} km = ${numero * 1000} metros`;
        break;
      case 'celsiusFahrenheit':
        res = `${numero}°C = ${(numero * 9/5 + 32).toFixed(2)}°F`;
        break;
      case 'usdBrl':
        const taxa = 5.00; // valor fixo para exemplo
        res = `$${numero} = R$${(numero * taxa).toFixed(2)}`;
        break;
      default:
        res = 'Operação inválida.';
    }

    setResultado(res);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Conversor zucunelli</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Digite o valor"
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={() => converter('metrosCentimetros')}>
          <Text style={styles.buttonText}>Metros → Centímetros</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => converter('kmMetros')}>
          <Text style={styles.buttonText}>Km → Metros</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => converter('celsiusFahrenheit')}>
          <Text style={styles.buttonText}>Celsius → Fahrenheit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => converter('usdBrl')}>
          <Text style={styles.buttonText}>Dólares → Reais</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultado}>{resultado}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#888',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 18,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    backgroundColor: '#4682B4',
    padding: 15,
    borderRadius: 8,
    marginVertical: 8,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
  },
  resultado: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

