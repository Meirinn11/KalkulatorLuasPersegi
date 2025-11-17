import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [sisi, setSisi] = useState('');
  const [hasil, setHasil] = useState(null);

  const hitungLuas = () => {
    const nilai = parseFloat(sisi);
    if (!isNaN(nilai)) {
      const luas = nilai * nilai;
      setHasil(luas);
    } else {
      setHasil('Masukkan angka yang valid!');
    }
  };

  const reset = () => {
    setSisi('');
    setHasil(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Kalkulator Luas Persegi</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan panjang sisi"
        keyboardType="numeric"
        value={sisi}
        onChangeText={setSisi}
      />

      <TouchableOpacity style={styles.button} onPress={hitungLuas}>
        <Text style={styles.buttonText}>Hitung</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: '#9A8C98', marginTop: 10 }]}
        onPress={reset}>
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      {hasil !== null && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            {typeof hasil === 'number'
              ? `Luas Persegi = ${hasil}`
              : hasil}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4A4E69',
    marginBottom: 30,
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#9A8C98',
    borderRadius: 10,
    padding: 10,
    backgroundColor: '#FFF',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#C9ADA7',
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultBox: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#F2E9E4',
    borderRadius: 10,
  },
  resultText: {
    fontSize: 18,
    color: '#22223B',
    fontWeight: '600',
  },
});
