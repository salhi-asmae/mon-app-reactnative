import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';

// Import our new screens
import HomeScreen from './screens/HomeScreen';
import CounterScreen from './screens/CounterScreen';
import CalculScreen from './screens/CalculScreen';
import MediaScreen from './screens/MediaScreen';
import PropsScreen from './screens/PropsScreen';
import UiScreen from './screens/UiScreen';
import WeatherScreen from './screens/WeatherScreen';
import CameraScreen from './screens/CameraScreen';
import MoviesScreen from './screens/MoviesScreen';
import SensorsScreen from './screens/SensorsScreen';

import { RootStackParamList } from './screens/HomeScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1565C0" />
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1565C0',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'App Asmae Salhi' }}
        />
        <Stack.Screen 
          name="Counter" 
          component={CounterScreen} 
          options={{ title: 'Compteur' }}
        />
        <Stack.Screen 
          name="Calcul" 
          component={CalculScreen} 
          options={{ title: 'Calculatrice' }}
        />
        <Stack.Screen
          name="Media"
          component={MediaScreen}
          options={{ title: 'Multimédia' }}
        />
        <Stack.Screen
          name="Props"
          component={PropsScreen}
          options={{ title: 'Props & State' }}
        />
        <Stack.Screen
          name="UItest"
          component={UiScreen}
          options={{ title: 'All UI Components' }}
        />
        <Stack.Screen
          name="Weather"
          component={WeatherScreen}
          options={{ title: 'Météo' }}
        />
        <Stack.Screen
          name="Camera"
          component={CameraScreen}
          options={{ title: 'Caméra & Vidéo' }}
        />
        <Stack.Screen
          name="Movies"
          component={MoviesScreen}
          options={{ title: 'Films' }}
        />
        <Stack.Screen
          name="Sensors"
          component={SensorsScreen}
          options={{ title: 'Communication' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
