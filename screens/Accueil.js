import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function Accueil({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎮 Guess the Number Game</Text>
      <Button title="Start Game" onPress={() => navigation.navigate('Game')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
  },
});
