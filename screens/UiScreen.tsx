import React, { useState, useRef, useEffect, useCallback, useMemo, useReducer } from 'react';
import {
  View, Text, Image, ImageBackground, TextInput,
  Button, TouchableOpacity, TouchableHighlight, TouchableWithoutFeedback, Pressable,
  ScrollView, FlatList, SectionList, VirtualizedList,
  ActivityIndicator, Switch, Modal, Alert,
  KeyboardAvoidingView, SafeAreaView, RefreshControl,
  Animated, Easing, PanResponder,
  Dimensions, PixelRatio, Platform, StyleSheet,
  Vibration, Keyboard, AppState, BackHandler,
  ToastAndroid, LayoutAnimation,
  useWindowDimensions, useColorScheme,
  Share, AccessibilityInfo, InteractionManager, NativeModules, LogBox,
  DrawerLayoutAndroid, ActionSheetIOS,
  StatusBar, Linking,
} from 'react-native';

const TOTAL_COMPONENTS = 55;

const flatData = [{ id: '1', label: 'Item A' }, { id: '2', label: 'Item B' }, { id: '3', label: 'Item C' }];
const sectionData = [{ title: 'Fruits', data: ['Pomme', 'Banane'] }, { title: 'Légumes', data: ['Carotte', 'Poivron'] }];
const virtualData = Array.from({ length: 4 }, (_, i) => ({ key: `v${i}`, label: `Virtual item ${i + 1}` }));
const staggerItems = ['A', 'B', 'C', 'D'];

type CountAction = { type: 'inc' } | { type: 'dec' } | { type: 'reset' };
const countReducer = (state: number, action: CountAction) => {
  switch (action.type) {
    case 'inc': return state + 1;
    case 'dec': return state - 1;
    case 'reset': return 0;
    default: return state;
  }
};

const SectionTitle = ({ index, title }: { index: number; title: string }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{index}. {title}</Text>
  </View>
);

const UiScreen = () => {
  const [textValue, setTextValue] = useState('');
  const [switchValue, setSwitchValue] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [pressedLabel, setPressedLabel] = useState('Appuyez sur un bouton');
  const [appState, setAppState] = useState(AppState.currentState);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [isScreenReader, setIsScreenReader] = useState(false);
  const [interactionMsg, setInteractionMsg] = useState('En attente...');
  const [layoutVisible, setLayoutVisible] = useState(true);
  const [isLooping, setIsLooping] = useState(false);
  const [reduceCount, dispatch] = useReducer(countReducer, 0);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const translateAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const springAnim = useRef(new Animated.Value(0)).current;
  const decayAnim = useRef(new Animated.Value(0)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const parallel1 = useRef(new Animated.Value(0)).current;
  const parallel2 = useRef(new Animated.Value(1)).current;
  const staggerAnims = useRef(staggerItems.map(() => new Animated.Value(0))).current;
  const interpolateAnim = useRef(new Animated.Value(0)).current;
  const pan = useRef(new Animated.ValueXY()).current;
  const textInputRef = useRef<TextInput>(null);
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  const { width: winWidth, height: winHeight } = useWindowDimensions();
  const { width: dimWidth, height: dimHeight } = Dimensions.get('window');
  const colorScheme = useColorScheme();

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => pan.extractOffset(),
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
      onPanResponderRelease: () => pan.flattenOffset(),
    }),
  ).current;

  useEffect(() => {
    const appSub = AppState.addEventListener('change', s => setAppState(s));
    const kbShow = Keyboard.addListener('keyboardDidShow', e => setKeyboardHeight(e.endCoordinates.height));
    const kbHide = Keyboard.addListener('keyboardDidHide', () => setKeyboardHeight(0));
    const backSub = BackHandler.addEventListener('hardwareBackPress', () => false);
    AccessibilityInfo.isScreenReaderEnabled().then(setIsScreenReader);
    return () => { appSub.remove(); kbShow.remove(); kbHide.remove(); backSub.remove(); };
  }, []);

  const runFade = () => {
    fadeAnim.setValue(1);
    Animated.sequence([
      Animated.timing(fadeAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  };
  const runTranslate = () => {
    translateAnim.setValue(0);
    Animated.sequence([
      Animated.timing(translateAnim, { toValue: 70, duration: 400, easing: Easing.out(Easing.quad), useNativeDriver: true }),
      Animated.timing(translateAnim, { toValue: 0, duration: 400, easing: Easing.in(Easing.quad), useNativeDriver: true }),
    ]).start();
  };
  const runScale = () => {
    scaleAnim.setValue(1);
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.4, duration: 300, easing: Easing.elastic(1), useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
    ]).start();
  };
  const runSpring = () => {
    springAnim.setValue(-60);
    Animated.spring(springAnim, { toValue: 0, tension: 50, friction: 4, velocity: 8, useNativeDriver: true }).start();
  };
  const runDecay = () => {
    decayAnim.setValue(0);
    Animated.decay(decayAnim, { velocity: 2, deceleration: 0.99, useNativeDriver: true }).start();
  };
  const toggleLoop = () => {
    if (isLooping) {
      loopRef.current?.stop();
      setIsLooping(false);
    } else {
      rotateAnim.setValue(0);
      loopRef.current = Animated.loop(
        Animated.timing(rotateAnim, { toValue: 1, duration: 1000, easing: Easing.linear, useNativeDriver: true }),
      );
      loopRef.current.start();
      setIsLooping(true);
    }
  };
  const runParallel = () => {
    parallel1.setValue(0); parallel2.setValue(1);
    Animated.parallel([
      Animated.timing(parallel1, { toValue: 60, duration: 700, useNativeDriver: true }),
      Animated.timing(parallel2, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  };
  const runStagger = () => {
    staggerAnims.forEach(a => a.setValue(0));
    Animated.stagger(150, staggerAnims.map(a =>
      Animated.timing(a, { toValue: 1, duration: 400, useNativeDriver: true }),
    )).start();
  };
  const runInterpolate = () => {
    interpolateAnim.setValue(0);
    Animated.timing(interpolateAnim, { toValue: 1, duration: 1000, useNativeDriver: false }).start();
  };

  const spin = rotateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const interpColor = interpolateAnim.interpolate({ inputRange: [0, 1], outputRange: ['#1565C0', '#E91E63'] });
  const interpRotate = interpolateAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  const memoValue = useMemo(() => staggerItems.map(s => s.toLowerCase()).join(', '), []);
  const memoCallback = useCallback(() => Alert.alert('useCallback', 'Callback mémoïsé appelé !'), []);

  const onRefresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1500); };
  const showToast = () => {
    if (Platform.OS === 'android') ToastAndroid.show('Toast Android !', ToastAndroid.SHORT);
    else Alert.alert('Toast', 'ToastAndroid est Android uniquement.');
  };

  let idx = 0;
  const S = (title: string) => { idx += 1; return <SectionTitle index={idx} title={title} />; };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#1565C0" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1565C0']} tintColor="#1565C0" />}
      >
        {/* ── Compteur ── */}
        <View style={styles.counter}>
          <View style={styles.counterBadge}>
            <Text style={styles.counterNumber}>{TOTAL_COMPONENTS}</Text>
          </View>
          <View>
            <Text style={styles.counterTitle}>Composants React Native</Text>
            <Text style={styles.counterSub}>tous démontrés sur cet écran</Text>
          </View>
        </View>

        {/* 1 */ S('View & Text')}
        <View style={styles.card}>
          <Text style={styles.label}>Text normal</Text>
          <Text style={styles.textBold}>Text en gras</Text>
          <Text style={styles.textItalic}>Text en italique</Text>
          <Text style={styles.textColor}>Text coloré #E91E63</Text>
          <Text numberOfLines={1} style={styles.label}>Tronqué : Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</Text>
        </View>

        {/* 2 */ S('Image')}
        <View style={styles.card}>
          <Image source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }} style={styles.image} resizeMode="contain" />
          <Text style={styles.hint}>resizeMode : contain · cover · stretch · center</Text>
        </View>

        {/* 3 */ S('ImageBackground')}
        <ImageBackground source={{ uri: 'https://picsum.photos/seed/rn/400/100' }} style={styles.imageBg} imageStyle={{ borderRadius: 12, opacity: 0.35 }}>
          <Text style={styles.imageBgText}>Texte sur ImageBackground</Text>
        </ImageBackground>

        {/* 4 */ S('TextInput')}
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.card}>
            <TextInput style={styles.input} placeholder="Simple..." placeholderTextColor="#90A4AE" value={textValue} onChangeText={setTextValue} />
            <TextInput style={styles.input} placeholder="Mot de passe" placeholderTextColor="#90A4AE" secureTextEntry />
            <TextInput style={[styles.input, styles.multiline]} placeholder="Multiline..." placeholderTextColor="#90A4AE" multiline numberOfLines={3} />
            <Text style={styles.hint}>Valeur : {textValue}</Text>
          </View>
        </KeyboardAvoidingView>

        {/* 5 */ S('Button')}
        <View style={styles.card}>
          <Button title="Button basique" color="#1565C0" onPress={() => Alert.alert('Button', 'Pressé !')} />
        </View>

        {/* 6 */ S('TouchableOpacity')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} activeOpacity={0.5} onPress={() => setPressedLabel('TouchableOpacity ✓')}>
            <Text style={styles.touchableText}>TouchableOpacity</Text>
          </TouchableOpacity>
        </View>

        {/* 7 */ S('TouchableHighlight')}
        <View style={styles.card}>
          <TouchableHighlight style={styles.touchable} underlayColor="#0D47A1" onPress={() => setPressedLabel('TouchableHighlight ✓')}>
            <Text style={styles.touchableText}>TouchableHighlight</Text>
          </TouchableHighlight>
        </View>

        {/* 8 */ S('TouchableWithoutFeedback')}
        <View style={styles.card}>
          <TouchableWithoutFeedback onPress={() => setPressedLabel('WithoutFeedback ✓')}>
            <View style={styles.touchable}><Text style={styles.touchableText}>TouchableWithoutFeedback</Text></View>
          </TouchableWithoutFeedback>
          <Text style={styles.hint}>{pressedLabel}</Text>
        </View>

        {/* 9 */ S('Pressable')}
        <View style={styles.card}>
          <Pressable
            onPress={() => setPressedLabel('Pressable ✓')}
            style={({ pressed }) => [styles.touchable, { backgroundColor: pressed ? '#0D47A1' : '#1565C0' }]}
          >
            {({ pressed }) => <Text style={styles.touchableText}>{pressed ? 'En cours...' : 'Pressable'}</Text>}
          </Pressable>
        </View>

        {/* 10 */ S('ActivityIndicator')}
        <View style={[styles.card, styles.row]}>
          <ActivityIndicator size="small" color="#1565C0" />
          <ActivityIndicator size="large" color="#E91E63" />
          <Text style={styles.hint}>small · large</Text>
        </View>

        {/* 11 */ S('Switch')}
        <View style={[styles.card, styles.row]}>
          <Text style={styles.label}>Switch : {switchValue ? 'ON' : 'OFF'}</Text>
          <Switch value={switchValue} onValueChange={setSwitchValue} trackColor={{ false: '#B0BEC5', true: '#1565C0' }} thumbColor="#fff" />
        </View>

        {/* 12 */ S('Modal')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={() => setModalVisible(true)}>
            <Text style={styles.touchableText}>Ouvrir le Modal</Text>
          </TouchableOpacity>
        </View>
        <Modal visible={modalVisible} transparent animationType="slide" onRequestClose={() => setModalVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={styles.modalTitle}>Modal React Native</Text>
              <Text style={styles.modalText}>animationType="slide"</Text>
              <Button title="Fermer" color="#1565C0" onPress={() => setModalVisible(false)} />
            </View>
          </View>
        </Modal>

        {/* 13 */ S('Alert')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={() => Alert.alert('Titre', 'Message', [{ text: 'Annuler', style: 'cancel' }, { text: 'OK' }])}>
            <Text style={styles.touchableText}>Afficher Alert</Text>
          </TouchableOpacity>
        </View>

        {/* 14 */ S('FlatList')}
        <View style={styles.card}>
          <FlatList data={flatData} keyExtractor={i => i.id} scrollEnabled={false}
            renderItem={({ item }) => <View style={styles.listItem}><Text style={styles.listItemText}>{item.label}</Text></View>}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
          />
        </View>

        {/* 15 */ S('SectionList')}
        <View style={styles.card}>
          <SectionList sections={sectionData} keyExtractor={(item, i) => item + i} scrollEnabled={false}
            renderSectionHeader={({ section }) => <Text style={styles.sectionListHeader}>{section.title}</Text>}
            renderItem={({ item }) => <View style={styles.listItem}><Text style={styles.listItemText}>{item}</Text></View>}
          />
        </View>

        {/* 16 */ S('VirtualizedList')}
        <View style={styles.card}>
          <VirtualizedList
            data={virtualData} keyExtractor={item => item.key}
            getItemCount={d => d.length} getItem={(d, i) => d[i]}
            scrollEnabled={false}
            renderItem={({ item }: any) => <View style={styles.listItem}><Text style={styles.listItemText}>{item.label}</Text></View>}
          />
          <Text style={styles.hint}>Base de FlatList — getItem / getItemCount manuels</Text>
        </View>

        {/* 17 */ S('Animated.timing & Easing')}
        <View style={styles.card}>
          <View style={[styles.row, { gap: 8, marginBottom: 10 }]}>
            <Animated.View style={[styles.animBox, { opacity: fadeAnim, flex: 1 }]}><Text style={styles.animBoxText}>Fade</Text></Animated.View>
            <Animated.View style={[styles.animBox, { transform: [{ translateX: translateAnim }], flex: 1 }]}><Text style={styles.animBoxText}>Move</Text></Animated.View>
            <Animated.View style={[styles.animBox, { transform: [{ scale: scaleAnim }], flex: 1 }]}><Text style={styles.animBoxText}>Scale</Text></Animated.View>
          </View>
          <View style={[styles.row, { gap: 8 }]}>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={runFade}><Text style={styles.smallBtnText}>Fade</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={runTranslate}><Text style={styles.smallBtnText}>Move</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={runScale}><Text style={styles.smallBtnText}>Scale</Text></TouchableOpacity>
          </View>
          <Text style={styles.hint}>Easing : quad, elastic, linear...</Text>
        </View>

        {/* 18 */ S('Animated.spring')}
        <View style={styles.card}>
          <Animated.View style={[styles.animBox, { transform: [{ translateY: springAnim }] }]}>
            <Text style={styles.animBoxText}>🏀 Spring</Text>
          </Animated.View>
          <TouchableOpacity style={[styles.touchable, { marginTop: 10 }]} onPress={runSpring}>
            <Text style={styles.touchableText}>Lancer (tension / friction / velocity)</Text>
          </TouchableOpacity>
        </View>

        {/* 19 */ S('Animated.decay')}
        <View style={styles.card}>
          <Animated.View style={[styles.animBox, { transform: [{ translateX: decayAnim }] }]}>
            <Text style={styles.animBoxText}>🎳 Decay</Text>
          </Animated.View>
          <TouchableOpacity style={[styles.touchable, { marginTop: 10 }]} onPress={runDecay}>
            <Text style={styles.touchableText}>Lancer (décélération physique)</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>velocity + deceleration → arrêt naturel</Text>
        </View>

        {/* 20 */ S('Animated.loop')}
        <View style={styles.card}>
          <Animated.View style={[styles.animBox, { transform: [{ rotate: spin }] }]}>
            <Text style={{ fontSize: 28 }}>🔄</Text>
          </Animated.View>
          <TouchableOpacity style={[styles.touchable, { marginTop: 10, backgroundColor: isLooping ? '#C62828' : '#1565C0' }]} onPress={toggleLoop}>
            <Text style={styles.touchableText}>{isLooping ? '⏹ Arrêter' : '▶ Démarrer boucle infinie'}</Text>
          </TouchableOpacity>
        </View>

        {/* 21 */ S('Animated.parallel & sequence')}
        <View style={styles.card}>
          <View style={[styles.row, { marginBottom: 10, height: 50 }]}>
            <Animated.View style={[styles.animDot, { transform: [{ translateX: parallel1 }] }]} />
            <Animated.View style={[styles.animDot, { opacity: parallel2, backgroundColor: '#E91E63' }]} />
          </View>
          <TouchableOpacity style={styles.touchable} onPress={runParallel}>
            <Text style={styles.touchableText}>Parallel (move + fade en même temps)</Text>
          </TouchableOpacity>
        </View>

        {/* 22 */ S('Animated.stagger')}
        <View style={styles.card}>
          <View style={[styles.row, { justifyContent: 'center', gap: 10, marginBottom: 10 }]}>
            {staggerAnims.map((anim, i) => (
              <Animated.View key={i} style={[styles.staggerBox, { opacity: anim, transform: [{ scale: anim }] }]}>
                <Text style={styles.animBoxText}>{staggerItems[i]}</Text>
              </Animated.View>
            ))}
          </View>
          <TouchableOpacity style={styles.touchable} onPress={runStagger}>
            <Text style={styles.touchableText}>Stagger (décalé 150ms)</Text>
          </TouchableOpacity>
        </View>

        {/* 23 */ S('Animated.interpolate')}
        <View style={styles.card}>
          <View style={[styles.row, { gap: 8, marginBottom: 10 }]}>
            <Animated.View style={[styles.animBox, { flex: 1, backgroundColor: interpColor }]}>
              <Text style={styles.animBoxText}>Couleur</Text>
            </Animated.View>
            <Animated.View style={[styles.animBox, { flex: 1, transform: [{ rotate: interpRotate }] }]}>
              <Text style={styles.animBoxText}>⬆️ Rotate</Text>
            </Animated.View>
          </View>
          <TouchableOpacity style={styles.touchable} onPress={runInterpolate}>
            <Text style={styles.touchableText}>Interpoler (couleur + rotation)</Text>
          </TouchableOpacity>
        </View>

        {/* 24 */ S('PanResponder')}
        <View style={[styles.card, { height: 150, overflow: 'hidden' }]}>
          <Text style={styles.hint}>Glissez la boîte :</Text>
          <Animated.View style={[styles.draggable, { transform: pan.getTranslateTransform() }]} {...panResponder.panHandlers}>
            <Text style={{ fontSize: 26 }}>✋</Text>
          </Animated.View>
        </View>

        {/* 25 */ S('LayoutAnimation')}
        <View style={styles.card}>
          {layoutVisible && (
            <View style={styles.layoutBox}>
              <Text style={styles.animBoxText}>Vue animée apparaît / disparaît</Text>
            </View>
          )}
          <TouchableOpacity style={[styles.touchable, { marginTop: 10 }]} onPress={() => {
            LayoutAnimation.configureNext(LayoutAnimation.Presets.spring);
            setLayoutVisible(v => !v);
          }}>
            <Text style={styles.touchableText}>{layoutVisible ? 'Masquer (spring)' : 'Afficher (spring)'}</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Anime automatiquement les changements de layout</Text>
        </View>

        {/* 26 */ S('Share')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={async () => {
            try { await Share.share({ message: 'Partagé depuis mon app React Native !', title: 'Mon App' }); }
            catch { /* cancelled */ }
          }}>
            <Text style={styles.touchableText}>🔗 Ouvrir le menu de partage</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Ouvre le sheet natif iOS/Android</Text>
        </View>

        {/* 27 */ S('AccessibilityInfo')}
        <View style={styles.card}>
          <Text style={styles.hint}>Lecteur d'écran actif : <Text style={{ fontWeight: '700', color: '#1565C0' }}>{String(isScreenReader)}</Text></Text>
          <TouchableOpacity style={[styles.touchable, { marginTop: 8 }]} onPress={() =>
            AccessibilityInfo.announceForAccessibility('Annonce de test pour l\'accessibilité')
          }>
            <Text style={styles.touchableText}>♿ Annoncer au lecteur d'écran</Text>
          </TouchableOpacity>
        </View>

        {/* 28 */ S('InteractionManager')}
        <View style={styles.card}>
          <Text style={styles.hint}>{interactionMsg}</Text>
          <TouchableOpacity style={[styles.touchable, { marginTop: 8 }]} onPress={() => {
            setInteractionMsg('⏳ En attente des animations...');
            InteractionManager.runAfterInteractions(() => setInteractionMsg('✅ Interactions terminées !'));
          }}>
            <Text style={styles.touchableText}>runAfterInteractions()</Text>
          </TouchableOpacity>
        </View>

        {/* 29 */ S('Dimensions')}
        <View style={styles.card}>
          <Text style={styles.hint}>Dimensions.get('window')</Text>
          <Text style={styles.hint}>Largeur : {dimWidth}px · Hauteur : {dimHeight}px</Text>
        </View>

        {/* 30 */ S('useWindowDimensions')}
        <View style={styles.card}>
          <Text style={styles.hint}>Hook réactif (mis à jour en temps réel)</Text>
          <Text style={styles.hint}>W : {winWidth.toFixed(0)}px · H : {winHeight.toFixed(0)}px</Text>
        </View>

        {/* 31 */ S('PixelRatio')}
        <View style={styles.card}>
          <Text style={styles.hint}>Ratio pixel : {PixelRatio.get()}</Text>
          <Text style={styles.hint}>FontScale : {PixelRatio.getFontScale()}</Text>
          <Text style={styles.hint}>100dp → {PixelRatio.getPixelSizeForLayoutSize(100)}px réels</Text>
        </View>

        {/* 32 */ S('Platform')}
        <View style={styles.card}>
          <Text style={styles.hint}>OS : {Platform.OS} · Version : {Platform.Version}</Text>
          <Text style={styles.hint}>isTV : {String(Platform.isTV)}</Text>
          <Text style={styles.hint}>Platform.select → {Platform.select({ android: 'Android ✓', ios: 'iOS ✓', default: 'Autre' })}</Text>
        </View>

        {/* 33 */ S('useColorScheme')}
        <View style={styles.card}>
          <Text style={styles.hint}>Schéma actuel : <Text style={{ fontWeight: '700', color: '#1565C0' }}>{colorScheme ?? 'null'}</Text></Text>
          <Text style={styles.hint}>'light' · 'dark' · null</Text>
        </View>

        {/* 34 */ S('Vibration')}
        <View style={styles.card}>
          <View style={[styles.row, { gap: 8 }]}>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => Vibration.vibrate(200)}>
              <Text style={styles.smallBtnText}>Simple</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => Vibration.vibrate([0, 100, 100, 200, 100, 300])}>
              <Text style={styles.smallBtnText}>Pattern</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1, backgroundColor: '#C62828' }]} onPress={() => Vibration.cancel()}>
              <Text style={styles.smallBtnText}>Stop</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 35 */ S('ToastAndroid')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={showToast}>
            <Text style={styles.touchableText}>Afficher Toast</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Android · SHORT / LONG / TOP / CENTER / BOTTOM</Text>
        </View>

        {/* 36 */ S('Keyboard')}
        <View style={styles.card}>
          <Text style={styles.hint}>Hauteur clavier : {keyboardHeight}px</Text>
          <TouchableOpacity style={[styles.touchable, { marginTop: 8 }]} onPress={() => Keyboard.dismiss()}>
            <Text style={styles.touchableText}>Keyboard.dismiss()</Text>
          </TouchableOpacity>
        </View>

        {/* 37 */ S('AppState')}
        <View style={styles.card}>
          <Text style={styles.hint}>État actuel : <Text style={{ fontWeight: '700', color: '#1565C0' }}>{appState}</Text></Text>
          <Text style={styles.hint}>active · background · inactive</Text>
        </View>

        {/* 38 */ S('BackHandler')}
        <View style={styles.card}>
          <Text style={styles.label}>BackHandler (Android)</Text>
          <Text style={styles.hint}>Écouteur actif sur cet écran — retourne false (comportement par défaut)</Text>
        </View>

        {/* 39 */ S('NativeModules')}
        <View style={styles.card}>
          <Text style={styles.hint}>Modules natifs disponibles :</Text>
          <Text style={styles.hint}>{Object.keys(NativeModules).slice(0, 5).join(' · ')}...</Text>
        </View>

        {/* 40 */ S('LogBox')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={() => {
            LogBox.ignoreLogs(['Warning:']);
            Alert.alert('LogBox', 'Warnings "Warning:" filtrés de la console.');
          }}>
            <Text style={styles.touchableText}>LogBox.ignoreLogs()</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>Filtre les warnings dans la console Dev</Text>
        </View>

        {/* 41 */ S('StyleSheet (avancé)')}
        <View style={styles.card}>
          <Text style={styles.hint}>hairlineWidth : {StyleSheet.hairlineWidth}px (1 pixel physique)</Text>
          <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: '#1565C0', marginVertical: 8 }} />
          <Text style={styles.hint}>absoluteFill → position:'absolute', top/left/right/bottom: 0</Text>
          <Text style={styles.hint}>StyleSheet.flatten([s1, s2]) → fusionne les styles</Text>
        </View>

        {/* 42 */ S('DrawerLayoutAndroid')}
        <View style={styles.card}>
          <Text style={styles.label}>DrawerLayoutAndroid</Text>
          <Text style={styles.hint}>Tiroir latéral natif Android. Encapsule tout le layout de l'écran (niveau racine).</Text>
          <View style={styles.platformBadge}>
            <Text style={styles.platformBadgeText}>ANDROID ONLY</Text>
          </View>
        </View>

        {/* 43 */ S('ActionSheetIOS')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={() => {
            if (Platform.OS === 'ios') {
              ActionSheetIOS.showActionSheetWithOptions(
                { options: ['Annuler', 'Option 1', 'Option 2'], cancelButtonIndex: 0, title: 'Action Sheet' },
                i => { if (i > 0) Alert.alert('Choix', `Option ${i}`); },
              );
            } else {
              Alert.alert('ActionSheetIOS', 'iOS uniquement.');
            }
          }}>
            <Text style={styles.touchableText}>Ouvrir ActionSheet</Text>
          </TouchableOpacity>
          <View style={[styles.platformBadge, { backgroundColor: '#1976D2' }]}>
            <Text style={styles.platformBadgeText}>IOS ONLY</Text>
          </View>
        </View>

        {/* 44 */ S('InputAccessoryView')}
        <View style={styles.card}>
          <Text style={styles.label}>InputAccessoryView</Text>
          <Text style={styles.hint}>Vue épinglée au-dessus du clavier iOS (barre d'outils, bouton "Terminé"...).</Text>
          <View style={[styles.platformBadge, { backgroundColor: '#1976D2' }]}>
            <Text style={styles.platformBadgeText}>IOS ONLY</Text>
          </View>
        </View>

        {/* 45 */ S('useRef')}
        <View style={styles.card}>
          <TextInput ref={textInputRef} style={styles.input} placeholder="Focus via useRef..." placeholderTextColor="#90A4AE" />
          <View style={[styles.row, { gap: 8 }]}>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => textInputRef.current?.focus()}>
              <Text style={styles.smallBtnText}>Focus</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1, backgroundColor: '#64748B' }]} onPress={() => textInputRef.current?.blur()}>
              <Text style={styles.smallBtnText}>Blur</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.hint}>useRef&lt;TextInput&gt;(null) → .focus() / .blur()</Text>
        </View>

        {/* 46 */ S('useCallback')}
        <View style={styles.card}>
          <TouchableOpacity style={styles.touchable} onPress={memoCallback}>
            <Text style={styles.touchableText}>Appeler le callback mémoïsé</Text>
          </TouchableOpacity>
          <Text style={styles.hint}>useCallback(fn, [deps]) — recréé uniquement si deps changent</Text>
        </View>

        {/* 47 */ S('useMemo')}
        <View style={styles.card}>
          <Text style={styles.hint}>Valeur mémoïsée : <Text style={{ fontWeight: '700', color: '#1565C0' }}>{memoValue}</Text></Text>
          <Text style={styles.hint}>useMemo(fn, [deps]) — recalculé uniquement si deps changent</Text>
        </View>

        {/* 48 */ S('useReducer')}
        <View style={styles.card}>
          <Text style={styles.reduceCount}>{reduceCount}</Text>
          <View style={[styles.row, { gap: 8 }]}>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1, backgroundColor: '#C62828' }]} onPress={() => dispatch({ type: 'dec' })}>
              <Text style={styles.smallBtnText}>−</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1, backgroundColor: '#64748B' }]} onPress={() => dispatch({ type: 'reset' })}>
              <Text style={styles.smallBtnText}>↺</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1, backgroundColor: '#2E7D32' }]} onPress={() => dispatch({ type: 'inc' })}>
              <Text style={styles.smallBtnText}>+</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.hint}>useReducer(reducer, 0) — pattern Redux</Text>
        </View>

        {/* 49 */ S('React.Fragment')}
        <View style={styles.card}>
          <React.Fragment>
            <View style={[styles.fragmentBox, { backgroundColor: '#BBDEFB' }]}><Text style={styles.fragmentText}>Fragment enfant 1</Text></View>
            <View style={[styles.fragmentBox, { backgroundColor: '#B2EBF2' }]}><Text style={styles.fragmentText}>Fragment enfant 2</Text></View>
            <View style={[styles.fragmentBox, { backgroundColor: '#B2DFDB' }]}><Text style={styles.fragmentText}>Fragment enfant 3</Text></View>
          </React.Fragment>
          <Text style={styles.hint}>{'<React.Fragment>'} groupe sans ajouter de View parent dans le DOM</Text>
        </View>

        {/* 50 */ S('KeyboardAvoidingView')}
        <View style={styles.card}>
          <Text style={styles.label}>Appliqué autour des TextInput (section 4)</Text>
          <Text style={styles.hint}>behavior : "padding" (iOS) · "height" · "position"</Text>
        </View>

        {/* 51 */ S('SafeAreaView')}
        <View style={styles.card}>
          <Text style={styles.label}>Tout l'écran est encapsulé dans SafeAreaView</Text>
          <Text style={styles.hint}>Gère encoches, barre de statut et barre home</Text>
        </View>

        {/* 52 */ S('ScrollView & RefreshControl')}
        <View style={styles.card}>
          <Text style={styles.label}>L'écran entier est un ScrollView + RefreshControl</Text>
          <Text style={styles.hint}>Tirez vers le bas pour simuler un refresh</Text>
        </View>

        {/* 53 */ S('StatusBar')}
        <View style={styles.card}>
          <Text style={styles.hint}>barStyle="light-content" · backgroundColor="#1565C0"</Text>
          <Text style={styles.hint}>translucent · hidden · animated</Text>
        </View>

        {/* 54 */ S('Linking')}
        <View style={styles.card}>
          <View style={[styles.row, { gap: 8 }]}>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => Linking.openURL('https://reactnative.dev')}>
              <Text style={styles.smallBtnText}>🌐 Web</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => Linking.openURL('tel:+212600000000')}>
              <Text style={styles.smallBtnText}>📞 Tel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallBtn, { flex: 1 }]} onPress={() => Linking.openURL('mailto:test@test.com')}>
              <Text style={styles.smallBtnText}>✉️ Mail</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 55 */ S('Transform Styles')}
        <View style={styles.card}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8, paddingVertical: 8 }}>
            <View style={[styles.transformBox, { transform: [{ rotate: '15deg' }] }]}><Text style={styles.transformText}>rotate 15°</Text></View>
            <View style={[styles.transformBox, { transform: [{ scaleX: 1.5 }] }]}><Text style={styles.transformText}>scaleX 1.5</Text></View>
            <View style={[styles.transformBox, { transform: [{ skewX: '20deg' }] }]}><Text style={styles.transformText}>skewX</Text></View>
            <View style={[styles.transformBox, { transform: [{ skewY: '10deg' }] }]}><Text style={styles.transformText}>skewY</Text></View>
            <View style={[styles.transformBox, { transform: [{ rotateY: '45deg' }] }]}><Text style={styles.transformText}>rotateY</Text></View>
            <View style={[styles.transformBox, { transform: [{ rotateZ: '30deg' }] }]}><Text style={styles.transformText}>rotateZ</Text></View>
          </ScrollView>
          <Text style={styles.hint}>rotate · scaleX/Y · skewX/Y · rotateY · rotateZ</Text>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#E3F2FD' },
  scroll: { flex: 1 },
  scrollContent: { padding: 16 },
  counter: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1565C0',
    borderRadius: 18, padding: 16, marginBottom: 16, gap: 16,
    shadowColor: '#1565C0', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 8, elevation: 6,
  },
  counterBadge: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  counterNumber: { fontSize: 28, fontWeight: '900', color: '#1565C0' },
  counterTitle: { fontSize: 16, fontWeight: '800', color: '#fff', marginBottom: 2 },
  counterSub: { fontSize: 12, color: 'rgba(255,255,255,0.75)' },
  sectionHeader: { backgroundColor: '#1565C0', borderRadius: 8, paddingVertical: 6, paddingHorizontal: 12, marginTop: 14, marginBottom: 6 },
  sectionTitle: { color: '#fff', fontWeight: '700', fontSize: 13, letterSpacing: 0.4 },
  card: { backgroundColor: '#fff', borderRadius: 12, padding: 14, shadowColor: '#1565C0', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3, marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { fontSize: 14, color: '#37474F', marginBottom: 4 },
  textBold: { fontSize: 14, fontWeight: 'bold', color: '#37474F', marginBottom: 4 },
  textItalic: { fontSize: 14, fontStyle: 'italic', color: '#37474F', marginBottom: 4 },
  textColor: { fontSize: 14, color: '#E91E63', marginBottom: 4 },
  hint: { fontSize: 12, color: '#78909C', marginTop: 4, fontStyle: 'italic' },
  image: { width: 80, height: 80, alignSelf: 'center' },
  imageBg: { height: 90, justifyContent: 'center', alignItems: 'center', borderRadius: 12, overflow: 'hidden', backgroundColor: '#BBDEFB', marginBottom: 4 },
  imageBgText: { fontSize: 16, fontWeight: '700', color: '#1565C0' },
  input: { borderWidth: 1, borderColor: '#90CAF9', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, marginBottom: 8, fontSize: 14, color: '#263238', backgroundColor: '#F3F8FF' },
  multiline: { height: 72, textAlignVertical: 'top' },
  touchable: { backgroundColor: '#1565C0', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 20, alignItems: 'center' },
  touchableText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  smallBtn: { backgroundColor: '#1565C0', borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  smallBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'center', alignItems: 'center' },
  modalBox: { backgroundColor: '#fff', borderRadius: 16, padding: 28, width: '80%', alignItems: 'center', elevation: 8 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#1565C0', marginBottom: 10 },
  modalText: { fontSize: 14, color: '#546E7A', textAlign: 'center', marginBottom: 20 },
  listItem: { paddingVertical: 8, paddingHorizontal: 4 },
  listItemText: { fontSize: 14, color: '#37474F' },
  separator: { height: 1, backgroundColor: '#E3F2FD' },
  sectionListHeader: { fontSize: 13, fontWeight: '700', color: '#1565C0', backgroundColor: '#E3F2FD', paddingVertical: 4, paddingHorizontal: 4, marginTop: 6, borderRadius: 4 },
  animBox: { backgroundColor: '#BBDEFB', borderRadius: 10, paddingVertical: 10, alignItems: 'center', marginBottom: 4 },
  animBoxText: { color: '#1565C0', fontWeight: '700', fontSize: 14 },
  animDot: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#1565C0' },
  staggerBox: { width: 52, height: 52, borderRadius: 10, backgroundColor: '#1565C0', justifyContent: 'center', alignItems: 'center' },
  draggable: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#1565C0', justifyContent: 'center', alignItems: 'center', alignSelf: 'flex-start', marginTop: 8 },
  layoutBox: { backgroundColor: '#BBDEFB', borderRadius: 10, padding: 14, alignItems: 'center', marginBottom: 4 },
  platformBadge: { alignSelf: 'flex-start', backgroundColor: '#4CAF50', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, marginTop: 8 },
  platformBadgeText: { color: '#fff', fontWeight: '700', fontSize: 11, letterSpacing: 0.5 },
  fragmentBox: { borderRadius: 8, padding: 10, marginBottom: 6, alignItems: 'center' },
  fragmentText: { color: '#1565C0', fontWeight: '600', fontSize: 13 },
  transformBox: { backgroundColor: '#BBDEFB', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, alignItems: 'center', justifyContent: 'center', minWidth: 80 },
  transformText: { color: '#1565C0', fontWeight: '700', fontSize: 12 },
  reduceCount: { fontSize: 52, fontWeight: '900', color: '#1565C0', textAlign: 'center', marginBottom: 12 },
});

export default UiScreen;
