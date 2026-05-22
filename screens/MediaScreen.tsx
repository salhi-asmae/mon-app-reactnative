import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import Video from 'react-native-video';

const MediaScreen = () => {
  const [isVideoPaused, setIsVideoPaused] = useState(true);
  const [isAudioPaused, setIsAudioPaused] = useState(true);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.headerTitle}>Contenu Multimédia</Text>

      {/* SECTION IMAGE */}
      <View style={styles.mediaCard}> 
        
        <Text style={styles.mediaTitle}>Image Local </Text>
        <Image
          source={require('../assets/maroc.jpg')}
          style={styles.imageViewer}
          resizeMode="cover"
        />
      </View>

      {/* SECTION IMAGE NETWORK */}
      <View style={styles.mediaCard}>
        <Text style={styles.mediaTitle}>Image Network</Text>
        <Image
          source={{ uri: 'https://picsum.photos/800/400' }}
          style={styles.imageViewer}
          resizeMode="cover"
        />
      </View>

      {/* SECTION VIDÉO */}
      <View style={styles.mediaCard}>
        <Text style={styles.mediaTitle}>Vidéo</Text>
        <View style={styles.videoContainer}>
          <Video
            source={require('../assets/video.mp4')}
            style={styles.videoPlayer}
            controls={true}
            paused={isVideoPaused}
            resizeMode="cover"
            onError={(e) => console.log('Video Error:', e)}
          />
        </View>
      </View>

      {/* SECTION AUDIO */}
      <View style={styles.mediaCard}>
        <Text style={styles.mediaTitle}>Audio</Text>
        <View style={styles.audioContainer}>
          <Video
            source={require('../assets/chat.mp3')}
            paused={isAudioPaused}
            onEnd={() => setIsAudioPaused(true)}
            style={{ width: 0, height: 0 }}
          />
          <View style={styles.audioControls}>
            <Text style={styles.audioStatus}>
              {isAudioPaused ? "L'audio est en pause" : 'Lecture en cours...'}
            </Text>
            <TouchableOpacity
              style={[styles.audioBtn, isAudioPaused ? styles.playBtn : styles.pauseBtn]}
              onPress={() => setIsAudioPaused(!isAudioPaused)}
            >
              <Text style={styles.audioBtnText}>
                {isAudioPaused ? '► Lire l\'audio' : '⏸ Mettre en pause'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  contentContainer: {
    padding: 24,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1565C0',
    marginBottom: 24,
  },
  mediaCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: '#1565C0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  mediaTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1565C0',
    marginBottom: 4,
  },
  mediaDesc: {
    fontSize: 14,
    color: '#1976D2',
    marginBottom: 16,
  },
  imageViewer: {
    width: '100%',
    height: 250,
    borderRadius: 12,
  },
  videoContainer: {
    width: '100%',
    height: 250,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
  },
  audioContainer: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
  },
  audioControls: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioStatus: {
    fontSize: 16,
    color: '#1565C0',
    marginBottom: 12,
    fontWeight: '500',
  },
  audioBtn: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    minWidth: 160,
    alignItems: 'center',
  },
  playBtn: {
    backgroundColor: '#1565C0',
  },
  pauseBtn: {
    backgroundColor: '#42A5F5',
  },
  audioBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default MediaScreen;
