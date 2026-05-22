import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const CounterScreen = () => {
  const [counter, setCounter] = useState(0);

  return (
    <View style={styles.container}>
      <View style={styles.counterCard}>
        <Text style={styles.title}>Compteur</Text>
        <Text style={styles.counterValue}>{counter}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.decrementBtn]}
            onPress={() => setCounter(counter - 1)}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>-1</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.incrementBtn]}
            onPress={() => setCounter(counter + 1)}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>+1</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => setCounter(0)}
          activeOpacity={0.8}
        >
          <Text style={styles.resetButtonText}>Réinitialiser</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  counterCard: {
    backgroundColor: '#ffffff',
    width: '100%',
    maxWidth: 400,
    padding: 30,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 20,
  },
  counterValue: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#1565C0',
    marginBottom: 40,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
    width: '100%',
    justifyContent: 'center',
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 16,
    minWidth: 100,
    alignItems: 'center',
  },
  incrementBtn: {
    backgroundColor: '#1565C0',
  },
  decrementBtn: {
    backgroundColor: '#42A5F5',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  resetButton: {
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 12,
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#90CAF9',
  },
  resetButtonText: {
    color: '#1565C0',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CounterScreen;
