import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import HomeScreen from './src/HomeScreen';
import AboutScreen from './src/AboutScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
      options={{
        header:() => "Home Screen"
      }}>
        <Stack.Screen 
        name="Home Screen" 
        component={HomeScreen}
        options={{ 
          header:() => "Home Screen"
         }}
        />

        <Stack.Screen name="About Screen" component={AboutScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


