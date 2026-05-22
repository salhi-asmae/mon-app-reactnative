import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import axios from 'axios';

const API_KEY = '76909883d81a80cc4168177b68f3255e';
const API_URL = 'https://api.openweathermap.org/data/2.5/weather';
const DEFAULT_CITY = 'Casablanca';

interface WeatherData {
  name: string;
  sys: { country: string; sunrise: number; sunset: number };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
  };
  weather: { description: string; icon: string; main: string }[];
  wind: { speed: number };
  visibility: number;
}

const weatherEmoji: Record<string, string> = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
  Dust: '🌪️',
  Sand: '🌪️',
  Tornado: '🌪️',
};

const formatTime = (unix: number) => {
  const d = new Date(unix * 1000);
  return d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
};

const WeatherScreen = () => {
  const [city, setCity] = useState(DEFAULT_CITY);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWeather(DEFAULT_CITY);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchWeather = async (targetCity?: string) => {
    const query = (targetCity ?? city).trim();
    if (!query) {
      setError('Veuillez entrer le nom d\'une ville.');
      return;
    }
    setLoading(true);
    setError('');
    setWeather(null);
    try {
      const response = await axios.get<WeatherData>(API_URL, {
        params: { q: query, appid: API_KEY, units: 'metric', lang: 'fr' },
      });
      const data = response.data;
      // Règle spéciale : EH (Sahara Occidental) → afficher MA
      if (data.sys.country === 'EH') {
        data.sys.country = 'MA';
      }
      setWeather(data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        setError('Ville introuvable. Vérifiez le nom et réessayez.');
      } else if (err.response?.status === 401) {
        setError('Clé API invalide.');
      } else {
        setError('Erreur réseau. Vérifiez votre connexion internet.');
      }
    } finally {
      setLoading(false);
    }
  };

  const emoji = weather ? (weatherEmoji[weather.weather[0].main] ?? '🌡️') : '';
  const iconUri = weather
    ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
    : null;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>🌤️ Météo</Text>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.input}
            placeholder="Entrez une ville..."
            placeholderTextColor="#90CAF9"
            value={city}
            onChangeText={setCity}
            onSubmitEditing={() => fetchWeather()}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.searchBtn} onPress={() => fetchWeather()} activeOpacity={0.8}>
            <Text style={styles.searchBtnText}>🔍</Text>
          </TouchableOpacity>
        </View>

        {loading && <ActivityIndicator size="large" color="#1565C0" style={styles.loader} />}

        {error !== '' && (
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {weather && (
          <View style={styles.card}>
            <Text style={styles.cityName}>
              {weather.name}, {weather.sys.country}
            </Text>

            <View style={styles.iconRow}>
              {iconUri && (
                <Image
                  source={{ uri: iconUri }}
                  style={styles.weatherIcon}
                  resizeMode="contain"
                />
              )}
              <Text style={styles.emojiIcon}>{emoji}</Text>
            </View>

            <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>
            <Text style={styles.description}>
              {weather.weather[0].description.charAt(0).toUpperCase() +
                weather.weather[0].description.slice(1)}
            </Text>

            <View style={styles.divider} />

            <View style={styles.detailsGrid}>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>🌡️ Min / Max</Text>
                <Text style={styles.detailValue}>
                  {Math.round(weather.main.temp_min)}° / {Math.round(weather.main.temp_max)}°
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>💧 Humidité</Text>
                <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>💨 Vent</Text>
                <Text style={styles.detailValue}>{Math.round(weather.wind.speed * 3.6)} km/h</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>👁️ Visibilité</Text>
                <Text style={styles.detailValue}>
                  {weather.visibility >= 1000
                    ? `${(weather.visibility / 1000).toFixed(1)} km`
                    : `${weather.visibility} m`}
                </Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>📊 Pression</Text>
                <Text style={styles.detailValue}>{weather.main.pressure} hPa</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>🌅 Lever</Text>
                <Text style={styles.detailValue}>{formatTime(weather.sys.sunrise)}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>🌇 Coucher</Text>
                <Text style={styles.detailValue}>{formatTime(weather.sys.sunset)}</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={styles.detailLabel}>🤔 Ressenti</Text>
                <Text style={styles.detailValue}>{Math.round(weather.main.feels_like)}°C</Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  scroll: {
    padding: 24,
    flexGrow: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 24,
    marginTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    backgroundColor: '#1565C0',
    color: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
  },
  searchBtn: {
    backgroundColor: '#1565C0',
    borderRadius: 14,
    paddingHorizontal: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBtnText: {
    fontSize: 20,
  },
  loader: {
    marginTop: 40,
  },
  errorBox: {
    backgroundColor: '#FFCDD2',
    borderRadius: 14,
    padding: 16,
  },
  errorText: {
    color: '#B71C1C',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#1565C0',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  cityName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  weatherIcon: {
    width: 80,
    height: 80,
  },
  emojiIcon: {
    fontSize: 48,
    marginLeft: 4,
  },
  temp: {
    fontSize: 64,
    fontWeight: '800',
    color: '#fff',
    lineHeight: 72,
  },
  description: {
    fontSize: 18,
    color: '#BBDEFB',
    marginTop: 8,
    marginBottom: 4,
    fontWeight: '500',
  },
  divider: {
    width: '80%',
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginVertical: 20,
  },
  detailsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    width: '100%',
    gap: 12,
  },
  detailItem: {
    width: '47%',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 12,
    color: '#BBDEFB',
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
  },
  detailValue: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '700',
  },
});

export default WeatherScreen;
