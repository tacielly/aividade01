import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Amanda Tacielly Terceiro B</Text>
      <Text>Pedro Henrique Terceiro B</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#b6e2d5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
