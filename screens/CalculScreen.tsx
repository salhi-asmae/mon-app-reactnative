import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, StatusBar } from 'react-native';

const CalculScreen = () => {
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [result, setResult] = useState<string | number>('0');

  const calculate = (operator: string) => {
    const n1 = parseFloat(val1);
    const n2 = parseFloat(val2);

    if (isNaN(n1) || isNaN(n2)) {
      setResult('Erreur : Entrez 2 nombres');
      return;
    }

    switch (operator) {
      case '+': setResult(n1 + n2); break;
      case '-': setResult(n1 - n2); break;
      case '*': setResult(n1 * n2); break;
      case '/': 
        setResult(n2 !== 0 ? (n1 / n2).toFixed(2) : 'Div par 0 !'); 
        break;
    }
  };

  const clearAll = () => {
    setVal1('');
    setVal2('');
    setResult('0');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <StatusBar barStyle="dark-content" />
      
      <Text style={styles.title}>Calculatrice</Text>

      {/* Zone d'affichage du résultat */}
      <View style={styles.resultCard}>
        <Text style={styles.resultLabel}>Résultat</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      {/* Zone de saisie */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Nombre 1</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          keyboardType="numeric"
          value={val1}
          onChangeText={setVal1}
        />

        <Text style={styles.label}>Nombre 2</Text>
        <TextInput
          style={styles.input}
          placeholder="0"
          keyboardType="numeric"
          value={val2}
          onChangeText={setVal2}
        />
      </View>

      {/* Boutons d'opérations */}
      <View style={styles.opsRow}>
        <OpButton symbol="+" color="#2563eb" onPress={() => calculate('+')} />
        <OpButton symbol="-" color="#2563eb" onPress={() => calculate('-')} />
        <OpButton symbol="×" color="#2563eb" onPress={() => calculate('*')} />
        <OpButton symbol="÷" color="#2563eb" onPress={() => calculate('/')} />
      </View>

      <TouchableOpacity style={styles.clearBtn} onPress={clearAll}>
        <Text style={styles.clearBtnText}>Effacer tout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

// Petit composant pour les boutons d'opérations
const OpButton = ({ symbol, color, onPress }: any) => (
  <TouchableOpacity style={[styles.opBtn, { backgroundColor: color }]} onPress={onPress}>
    <Text style={styles.opText}>{symbol}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1e3a8a',
    marginBottom: 30,
  },
  resultCard: {
    backgroundColor: '#eff6ff',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#dbeafe',
  },
  resultLabel: {
    color: '#60a5fa',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  resultText: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#1e40af',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 15,
    padding: 18,
    fontSize: 20,
    color: '#0f172a',
    marginBottom: 20,
  },
  opsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  opBtn: {
    width: '22%',
    aspectRatio: 1,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#2563eb',
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  opText: {
    color: 'white',
    fontSize: 26,
    fontWeight: 'bold',
  },
  clearBtn: {
    padding: 18,
    alignItems: 'center',
  },
  clearBtnText: {
    color: '#ef4444',
    fontWeight: '700',
    fontSize: 16,
  },
});

export default CalculScreen;