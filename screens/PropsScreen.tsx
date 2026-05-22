import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  ScrollView,
  Switch,
} from 'react-native';

// ─── COMPOSANT ENFANT 1 : Formulaire de connexion ─────────────────────────────
// Props reçues : emailValue (string), passwordValue (string),
//               onEmailChange (fonction), onPasswordChange (fonction), onSubmit (fonction)
const LoginFormCard = ({
  emailValue,
  passwordValue,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: {
  emailValue: string;
  passwordValue: string;
  onEmailChange: (t: string) => void;
  onPasswordChange: (t: string) => void;
  onSubmit: () => void;
}) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>📝 Formulaire de connexion</Text>
    <Text style={styles.propsTag}>Props reçues : emailValue · passwordValue · onEmailChange · onPasswordChange · onSubmit</Text>

    <Text style={styles.label}>Adresse Email</Text>
    <TextInput
      style={styles.input}
      placeholder="exemple@mail.com"
      placeholderTextColor="#94a3b8"
      value={emailValue}
      onChangeText={onEmailChange}
      autoCapitalize="none"
      keyboardType="email-address"
    />

    <Text style={styles.label}>Mot de passe</Text>
    <TextInput
      style={styles.input}
      placeholder="Votre mot de passe"
      placeholderTextColor="#94a3b8"
      value={passwordValue}
      onChangeText={onPasswordChange}
      secureTextEntry
    />

    <TouchableOpacity style={styles.submitBtn} onPress={onSubmit} activeOpacity={0.8}>
      <Text style={styles.submitBtnText}>Se connecter</Text>
    </TouchableOpacity>

    <View style={styles.stateDisplay}>
      <Text style={styles.stateLabel}>State email :</Text>
      <Text style={styles.stateValue}>{emailValue || '—'}</Text>
    </View>
  </View>
);

// ─── COMPOSANT ENFANT 2 : Compteur ────────────────────────────────────────────
// Props reçues : count (number), label (string),
//               onIncrement (fonction), onDecrement (fonction), onReset (fonction)
const CounterCard = ({
  count,
  label,
  onIncrement,
  onDecrement,
  onReset,
}: {
  count: number;
  label: string;
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
}) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>🔢 Compteur</Text>
    <Text style={styles.propsTag}>Props reçues : count (number) · label (string) · onIncrement · onDecrement · onReset</Text>

    <Text style={styles.counterLabel}>{label}</Text>
    <Text style={[styles.counterValue, count < 0 && { color: '#DC2626' }, count > 0 && { color: '#16A34A' }]}>
      {count}
    </Text>

    <View style={styles.counterRow}>
      <TouchableOpacity style={[styles.counterBtn, { backgroundColor: '#DC2626' }]} onPress={onDecrement} activeOpacity={0.8}>
        <Text style={styles.counterBtnText}>−</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.counterBtn, { backgroundColor: '#64748B' }]} onPress={onReset} activeOpacity={0.8}>
        <Text style={styles.counterBtnText}>↺</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.counterBtn, { backgroundColor: '#16A34A' }]} onPress={onIncrement} activeOpacity={0.8}>
        <Text style={styles.counterBtnText}>+</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.stateDisplay}>
      <Text style={styles.stateLabel}>State count :</Text>
      <Text style={styles.stateValue}>{count}</Text>
    </View>
  </View>
);

// ─── COMPOSANT ENFANT 3 : Toggle Thème ────────────────────────────────────────
// Props reçues : isDark (boolean), username (string), onToggle (fonction)
const ThemeCard = ({
  isDark,
  username,
  onToggle,
}: {
  isDark: boolean;
  username: string;
  onToggle: (v: boolean) => void;
}) => (
  <View style={[styles.card, isDark && styles.cardDark]}>
    <Text style={[styles.cardTitle, isDark && { color: '#E2E8F0' }]}>🎨 Toggle Thème</Text>
    <Text style={[styles.propsTag, isDark && { color: '#94A3B8' }]}>
      Props reçues : isDark (boolean) · username (string) · onToggle (fonction)
    </Text>

    <Text style={[styles.themeUsername, isDark && { color: '#CBD5E1' }]}>
      👤 Utilisateur : <Text style={{ fontWeight: '700' }}>{username || 'Anonyme'}</Text>
    </Text>

    <View style={styles.toggleRow}>
      <Text style={[styles.toggleLabel, isDark && { color: '#94A3B8' }]}>
        {isDark ? '🌙 Mode Nuit' : '☀️ Mode Jour'}
      </Text>
      <Switch
        value={isDark}
        onValueChange={onToggle}
        trackColor={{ false: '#CBD5E1', true: '#3B82F6' }}
        thumbColor={isDark ? '#1D4ED8' : '#f4f3f4'}
      />
    </View>

    <View style={[styles.stateDisplay, isDark && { backgroundColor: '#1E293B' }]}>
      <Text style={[styles.stateLabel, isDark && { color: '#94A3B8' }]}>State isDark :</Text>
      <Text style={[styles.stateValue, isDark && { color: '#60A5FA' }]}>{String(isDark)}</Text>
    </View>
  </View>
);

// ─── COMPOSANT PARENT ─────────────────────────────────────────────────────────
const PropsScreen = () => {
  // States
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [count, setCount] = useState(0);
  const [isDark, setIsDark] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Champs vides', 'Veuillez remplir toutes les informations.');
      return;
    }
    Alert.alert('Données de connexion', `Email : ${email}\nMot de passe : ${password}`);
  };

  return (
    <ScrollView
      style={[styles.container, isDark && { backgroundColor: '#0F172A' }]}
      contentContainerStyle={styles.content}
    >
      <Text style={[styles.pageTitle, isDark && { color: '#60A5FA' }]}>Props & State</Text>
      <Text style={[styles.pageSubtitle, isDark && { color: '#64748B' }]}>
        Démonstration du passage de données parent → enfant
      </Text>

      {/* Résumé des states du parent */}
      <View style={[styles.parentBox, isDark && { backgroundColor: '#1E293B', borderColor: '#334155' }]}>
        <Text style={[styles.parentBoxTitle, isDark && { color: '#94A3B8' }]}>
          🧠 States du composant Parent
        </Text>
        <Text style={[styles.parentBoxItem, isDark && { color: '#CBD5E1' }]}>email (string) : <Text style={styles.parentBoxVal}>{email || '—'}</Text></Text>
        <Text style={[styles.parentBoxItem, isDark && { color: '#CBD5E1' }]}>password (string) : <Text style={styles.parentBoxVal}>{password ? '••••••' : '—'}</Text></Text>
        <Text style={[styles.parentBoxItem, isDark && { color: '#CBD5E1' }]}>count (number) : <Text style={styles.parentBoxVal}>{count}</Text></Text>
        <Text style={[styles.parentBoxItem, isDark && { color: '#CBD5E1' }]}>isDark (boolean) : <Text style={styles.parentBoxVal}>{String(isDark)}</Text></Text>
      </View>

      {/* Enfant 1 */}
      <LoginFormCard
        emailValue={email}
        passwordValue={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onSubmit={handleLogin}
      />

      {/* Enfant 2 */}
      <CounterCard
        count={count}
        label="Valeur actuelle du compteur"
        onIncrement={() => setCount(c => c + 1)}
        onDecrement={() => setCount(c => c - 1)}
        onReset={() => setCount(0)}
      />

      {/* Enfant 3 */}
      <ThemeCard
        isDark={isDark}
        username={email}
        onToggle={setIsDark}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 20,
  },
  parentBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  parentBoxTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  parentBoxItem: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 4,
  },
  parentBoxVal: {
    fontWeight: '700',
    color: '#2563EB',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
  },
  propsTag: {
    fontSize: 11,
    color: '#94A3B8',
    fontStyle: 'italic',
    marginBottom: 16,
    backgroundColor: '#F8FAFC',
    padding: 8,
    borderRadius: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#0F172A',
    marginBottom: 12,
  },
  submitBtn: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
  stateDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0FDF4',
    borderRadius: 10,
    padding: 10,
    marginTop: 14,
    gap: 6,
  },
  stateLabel: {
    fontSize: 13,
    color: '#64748B',
    fontWeight: '600',
  },
  stateValue: {
    fontSize: 13,
    color: '#16A34A',
    fontWeight: '700',
  },
  // Compteur
  counterLabel: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 8,
  },
  counterValue: {
    fontSize: 64,
    fontWeight: '800',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 16,
  },
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
  },
  counterBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterBtnText: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 30,
  },
  // Toggle
  themeUsername: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
});

export default PropsScreen;
