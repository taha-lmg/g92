import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function Game() {
  const [secret, setSecret] = useState('');
  const [guess, setGuess] = useState('');
  const [feedback, setFeedback] = useState('');
  const [win, setWin] = useState(false);
  const [history, setHistory] = useState([]); // 🆕 for attempts history

  // Generate random 4 digit number
  useEffect(() => {
    const randomNumber = Math.floor(1000 + Math.random() * 9000).toString();
    setSecret(randomNumber);
  }, []);

  const checkGuess = () => {
    if (guess.length !== 4) return;

    let result = '';

    for (let i = 0; i < 4; i++) {
      if (guess[i] === secret[i]) {
        result += '+';
      } else {
        result += '-';
      }
    }

    setFeedback(result);

    // 🆕 Save attempt to history
    setHistory(prev => [
      ...prev,
      { guess: guess, result: result }
    ]);

    if (result === '++++') {
      setWin(true);
    }

    setGuess('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Guess the 4-digit number</Text>


      <TextInput
        style={styles.input}
        keyboardType="numeric"
        maxLength={4}
        value={guess}
        onChangeText={setGuess}
        placeholder="Enter 4 digits"
      />

      <Button title="Check" onPress={checkGuess} />

      <Text style={styles.feedback}>{feedback}</Text>

      {win && <Text style={styles.win}>++++ 🎉 YOU WIN!</Text>}

      {/* 🆕 Attempt History */}
      <Text style={styles.historyTitle}>Attempt History</Text>

      <ScrollView style={styles.historyBox}>
        {history.map((item, index) => (
          <Text key={index} style={styles.historyItem}>
            {item.guess} → {item.result}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
  },
  input: {
    borderWidth: 1,
    width: 120,
    textAlign: 'center',
    fontSize: 20,
    padding: 5,
    marginVertical: 10,
  },
  feedback: {
    fontSize: 24,
    marginTop: 10,
    letterSpacing: 10,
  },
  title: {
    fontSize: 20,
    marginBottom: 10,
  },
  win: {
    fontSize: 22,
    color: 'green',
    marginTop: 10,
  },
  secret: {
    fontSize: 12,
    color: 'gray',
    marginBottom: 10,
  },
  historyTitle: {
    fontSize: 18,
    marginTop: 20,
    fontWeight: 'bold',
  },
  historyBox: {
    marginTop: 10,
    maxHeight: 150,
    width: '80%',
  },
  historyItem: {
    fontSize: 16,
    textAlign: 'center',
  },
});
