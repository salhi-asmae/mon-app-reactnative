import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type RootStackParamList = {
  Home: undefined;
  Counter: undefined;
  Calcul: undefined;
  Media: undefined;
  Props: undefined;
  UItest: undefined;
  Weather: undefined;
  Camera: undefined;
  Movies: undefined;
  Sensors: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>AS</Text>
          </View>
          <View>
            <Text style={styles.title}>Projet React Native</Text>
            <Text style={styles.subtitle}>Asmae Salhi — SDDI4</Text>
          </View>
        </View>
      </View>

      <View style={styles.cardsContainer}>
        <TouchableOpacity
          style={[styles.card, styles.counterCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Counter')}
        >
          <Text style={styles.cardTitle}> Compteur</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.calculCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Calcul')}
        >
          <Text style={styles.cardTitle}> Calculatrice</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.mediaCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Media')}
        >
          <Text style={styles.cardTitle}> Multimédia</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.propsCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Props')}
        >
          <Text style={styles.cardTitle}>Props & State</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.uiCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('UItest')}
        >
          <Text style={styles.cardTitle}>All UI Components</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.weatherCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Weather')}
        >
          <Text style={styles.cardTitle}>Météo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.cameraCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Camera')}
        >
          <Text style={styles.cardTitle}>📷 Caméra & Vidéo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.moviesCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Movies')}
        >
          <Text style={styles.cardTitle}>🎬 Films</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.card, styles.sensorsCard]}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('Sensors')}
        >
          <Text style={styles.cardTitle}>📞 Communication</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.footer}>Asmae Salhi - SDDI4</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    marginTop: 32,
    marginBottom: 32,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1565C0',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  logoText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#1976D2',
    fontWeight: '500',
  },
  cardsContainer: {
    gap: 20,
  },
  card: {
    padding: 24,
    borderRadius: 20,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  counterCard: {
    backgroundColor: '#1565C0',
  },
  calculCard: {
    backgroundColor: '#1976D2',
  },
  mediaCard: {
    backgroundColor: '#42A5F5',
  },
  propsCard: {
    backgroundColor: '#0D47A1',
  },
  uiCard: {
    backgroundColor: '#6A1B9A',
  },
  weatherCard: {
    backgroundColor: '#0277BD',
  },
  cameraCard: {
    backgroundColor: '#6A1B9A',
  },
  moviesCard: {
    backgroundColor: '#B71C1C',
  },
  sensorsCard: {
    backgroundColor: '#1B5E20',
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  footer: {
    textAlign: 'center',
    marginTop: 24,
    color: '#1565C0',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HomeScreen;
