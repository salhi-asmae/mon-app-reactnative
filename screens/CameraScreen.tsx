import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import Video from 'react-native-video';

const CameraScreen = () => {
  const [photo, setPhoto] = useState<string | null>(null);
  const [videoUri, setVideoUri] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);

  const requestPermissions = async () => {
    if (Platform.OS !== 'android') return true;
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
      return (
        granted[PermissionsAndroid.PERMISSIONS.CAMERA] === PermissionsAndroid.RESULTS.GRANTED &&
        granted[PermissionsAndroid.PERMISSIONS.RECORD_AUDIO] === PermissionsAndroid.RESULTS.GRANTED
      );
    } catch {
      return false;
    }
  };

  const takePhoto = async () => {
    const ok = await requestPermissions();
    if (!ok) {
      Alert.alert('Permission refusée', "Autorisez l'accès à la caméra dans les paramètres.");
      return;
    }
    launchCamera({ mediaType: 'photo', quality: 0.85, saveToPhotos: true }, res => {
      if (res.didCancel) return;
      if (res.errorCode) {
        Alert.alert('Erreur', res.errorMessage || "Impossible d'ouvrir la caméra.");
        return;
      }
      if (res.assets?.[0]?.uri) setPhoto(res.assets[0].uri);
    });
  };

  const recordVideo = async () => {
    const ok = await requestPermissions();
    if (!ok) {
      Alert.alert('Permission refusée', "Autorisez l'accès à la caméra dans les paramètres.");
      return;
    }
    launchCamera(
      { mediaType: 'video', videoQuality: 'medium', durationLimit: 30, saveToPhotos: true },
      res => {
        if (res.didCancel) return;
        if (res.errorCode) {
          Alert.alert('Erreur', res.errorMessage || "Impossible d'enregistrer la vidéo.");
          return;
        }
        if (res.assets?.[0]?.uri) {
          setVideoUri(res.assets[0].uri);
          setVideoPlaying(false);
        }
      },
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>📷 Caméra & Vidéo</Text>

      {/* Photo */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📷 Appareil Photo</Text>
        <TouchableOpacity style={styles.btn} onPress={takePhoto} activeOpacity={0.85}>
          <Text style={styles.btnText}>Prendre une photo</Text>
        </TouchableOpacity>

        {photo ? (
          <>
            <Image source={{ uri: photo }} style={styles.preview} resizeMode="cover" />
            <TouchableOpacity
              style={[styles.deleteBtn, { backgroundColor: '#C62828' }]}
              onPress={() => setPhoto(null)}
              activeOpacity={0.85}
            >
              <Text style={styles.deleteBtnText}>🗑️ Supprimer la photo</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>📷</Text>
            <Text style={styles.placeholderText}>Aucune photo capturée</Text>
          </View>
        )}
      </View>

      {/* Vidéo */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎬 Caméra Vidéo</Text>
        <TouchableOpacity
          style={[styles.btn, { backgroundColor: '#6A1B9A' }]}
          onPress={recordVideo}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>Enregistrer une vidéo</Text>
        </TouchableOpacity>

        {videoUri ? (
          <>
            <View style={styles.videoContainer}>
              <Video
                source={{ uri: videoUri }}
                style={styles.videoPlayer}
                paused={!videoPlaying}
                controls={true}
                resizeMode="cover"
                onEnd={() => setVideoPlaying(false)}
              />
              {!videoPlaying && (
                <TouchableOpacity
                  style={styles.playOverlay}
                  onPress={() => setVideoPlaying(true)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.playIcon}>▶</Text>
                </TouchableOpacity>
              )}
            </View>
            <TouchableOpacity
              style={[styles.deleteBtn, { backgroundColor: '#4A148C' }]}
              onPress={() => { setVideoUri(null); setVideoPlaying(false); }}
              activeOpacity={0.85}
            >
              <Text style={styles.deleteBtnText}>🗑️ Supprimer la vidéo</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>🎬</Text>
            <Text style={styles.placeholderText}>Aucune vidéo enregistrée</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 20,
    marginTop: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 14,
  },
  btn: {
    backgroundColor: '#1565C0',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  deleteBtn: {
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  deleteBtnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 14,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 14,
    height: 140,
    borderWidth: 2,
    borderColor: '#BBDEFB',
    borderStyle: 'dashed',
  },
  placeholderIcon: {
    fontSize: 40,
    marginBottom: 8,
    opacity: 0.5,
  },
  placeholderText: {
    fontSize: 14,
    color: '#90A4AE',
    fontWeight: '600',
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    marginTop: 4,
  },
  videoContainer: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginTop: 4,
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  playIcon: {
    fontSize: 48,
    color: '#fff',
  },
});

export default CameraScreen;
