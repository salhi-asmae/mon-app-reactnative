import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
  ScrollView,
  Alert,
  Platform,
  ToastAndroid,
} from 'react-native';

const SensorsScreen = () => {
  const [phone, setPhone] = useState('');
  const [smsBody, setSmsBody] = useState('');

  const showToast = (msg: string) => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.SHORT);
    } else {
      Alert.alert('', msg);
    }
  };

  const makeCall = () => {
    if (!phone.trim()) {
      showToast('Entrez un numéro de téléphone.');
      return;
    }
    Linking.openURL(`tel:${phone.trim()}`).catch(() =>
      Alert.alert('Erreur', "Impossible d'ouvrir le composeur téléphonique."),
    );
  };

  const sendSMS = () => {
    if (!phone.trim()) {
      showToast('Entrez un numéro de téléphone.');
      return;
    }
    const body = smsBody.trim();
    const separator = Platform.OS === 'ios' ? '&' : '?';
    const url = `sms:${phone.trim()}${body ? `${separator}body=${encodeURIComponent(body)}` : ''}`;
    Linking.openURL(url).catch(() =>
      Alert.alert('Erreur', "Impossible d'ouvrir l'application SMS."),
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.pageTitle}>📞 Communication</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📞 Appel & SMS</Text>

        <Text style={styles.label}>Numéro de téléphone</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex : +212612345678"
          placeholderTextColor="#90CAF9"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          style={[styles.btn, styles.btnCall]}
          onPress={makeCall}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>📞 Appeler</Text>
        </TouchableOpacity>

        <View style={styles.divider} />

        <Text style={styles.label}>Message SMS</Text>
        <TextInput
          style={[styles.input, styles.inputMultiline]}
          placeholder="Écrivez votre message..."
          placeholderTextColor="#90CAF9"
          value={smsBody}
          onChangeText={setSmsBody}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[styles.btn, styles.btnSMS]}
          onPress={sendSMS}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>💬 Envoyer SMS</Text>
        </TouchableOpacity>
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
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1565C0',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#1565C0',
    color: '#fff',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    marginBottom: 12,
  },
  inputMultiline: {
    height: 100,
    paddingTop: 12,
  },
  btn: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 4,
  },
  btnCall: {
    backgroundColor: '#2E7D32',
  },
  btnSMS: {
    backgroundColor: '#E65100',
  },
  btnText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#E3F2FD',
    marginVertical: 16,
  },
});

export default SensorsScreen;
