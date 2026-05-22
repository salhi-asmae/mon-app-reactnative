import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';

const API_KEY = 'd99f4109';
const API_URL = 'https://www.omdbapi.com/';

interface Movie {
  imdbID: string;
  Title: string;
  Year: string;
  Poster: string;
}

interface MovieDetails extends Movie {
  Plot: string;
  Director: string;
  Actors: string;
  Genre: string;
  Runtime: string;
  imdbRating: string;
  Language: string;
  Country: string;
  Awards: string;
}

const MoviesScreen = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedMovie, setSelectedMovie] = useState<MovieDetails | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const searchMovies = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setMovies([]);
    try {
      const res = await axios.get(API_URL, {
        params: { apikey: API_KEY, s: query.trim(), type: 'movie' },
      });
      if (res.data.Response === 'True') {
        setMovies(res.data.Search);
      } else {
        setError(res.data.Error || 'Aucun film trouvé.');
      }
    } catch {
      setError('Erreur réseau. Vérifiez votre connexion.');
    } finally {
      setLoading(false);
    }
  };

  const fetchDetails = async (imdbID: string) => {
    setModalVisible(true);
    setDetailsLoading(true);
    setSelectedMovie(null);
    try {
      const res = await axios.get(API_URL, {
        params: { apikey: API_KEY, i: imdbID, plot: 'full' },
      });
      setSelectedMovie(res.data);
    } catch {
      setModalVisible(false);
    } finally {
      setDetailsLoading(false);
    }
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedMovie(null);
  };

  const renderMovie = ({ item }: { item: Movie }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => fetchDetails(item.imdbID)}
      activeOpacity={0.85}
    >
      {item.Poster !== 'N/A' ? (
        <Image source={{ uri: item.Poster }} style={styles.poster} resizeMode="cover" />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Text style={styles.noPosterText}>🎬</Text>
        </View>
      )}
      <Text style={styles.movieTitle} numberOfLines={2}>
        {item.Title}
      </Text>
      <Text style={styles.movieYear}>{item.Year}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Chercher un film..."
          placeholderTextColor="#90CAF9"
          value={query}
          onChangeText={setQuery}
          onSubmitEditing={searchMovies}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchBtn} onPress={searchMovies} activeOpacity={0.8}>
          <Text style={styles.searchBtnText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#1565C0" style={styles.loader} />}

      {error !== '' && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={item => item.imdbID}
        numColumns={2}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
      />

      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {detailsLoading ? (
              <ActivityIndicator size="large" color="#1565C0" style={{ marginTop: 40 }} />
            ) : selectedMovie ? (
              <ScrollView showsVerticalScrollIndicator={false}>
                <TouchableOpacity style={styles.closeBtn} onPress={closeModal}>
                  <Text style={styles.closeBtnText}>✕</Text>
                </TouchableOpacity>

                {selectedMovie.Poster !== 'N/A' && (
                  <Image
                    source={{ uri: selectedMovie.Poster }}
                    style={styles.detailPoster}
                    resizeMode="contain"
                  />
                )}

                <Text style={styles.detailTitle}>{selectedMovie.Title}</Text>
                <Text style={styles.detailMeta}>
                  {selectedMovie.Year} · {selectedMovie.Runtime} · {selectedMovie.Genre}
                </Text>

                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingText}>⭐ {selectedMovie.imdbRating} / 10</Text>
                </View>

                <Text style={styles.sectionLabel}>Synopsis</Text>
                <Text style={styles.detailText}>{selectedMovie.Plot}</Text>

                <Text style={styles.sectionLabel}>Réalisateur</Text>
                <Text style={styles.detailText}>{selectedMovie.Director}</Text>

                <Text style={styles.sectionLabel}>Acteurs</Text>
                <Text style={styles.detailText}>{selectedMovie.Actors}</Text>

                <Text style={styles.sectionLabel}>Langue · Pays</Text>
                <Text style={styles.detailText}>
                  {selectedMovie.Language} · {selectedMovie.Country}
                </Text>

                {selectedMovie.Awards !== 'N/A' && (
                  <>
                    <Text style={styles.sectionLabel}>Récompenses</Text>
                    <Text style={styles.detailText}>{selectedMovie.Awards}</Text>
                  </>
                )}
              </ScrollView>
            ) : null}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    padding: 16,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    backgroundColor: '#1565C0',
    color: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
  },
  searchBtn: {
    backgroundColor: '#1565C0',
    borderRadius: 14,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchBtnText: {
    fontSize: 20,
  },
  loader: {
    marginVertical: 20,
  },
  errorBox: {
    backgroundColor: '#FFCDD2',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  errorText: {
    color: '#B71C1C',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 14,
  },
  grid: {
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
  },
  movieCard: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  poster: {
    width: '100%',
    height: 200,
  },
  noPoster: {
    backgroundColor: '#BBDEFB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noPosterText: {
    fontSize: 48,
  },
  movieTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1565C0',
    padding: 8,
    paddingBottom: 2,
  },
  movieYear: {
    fontSize: 12,
    color: '#1976D2',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 24,
    maxHeight: '90%',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    backgroundColor: '#E3F2FD',
    borderRadius: 20,
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  closeBtnText: {
    fontSize: 16,
    color: '#1565C0',
    fontWeight: '700',
  },
  detailPoster: {
    width: '100%',
    height: 280,
    borderRadius: 16,
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 6,
  },
  detailMeta: {
    fontSize: 13,
    color: '#1976D2',
    marginBottom: 12,
  },
  ratingBadge: {
    backgroundColor: '#1565C0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  ratingText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#1565C0',
    marginTop: 12,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default MoviesScreen;
