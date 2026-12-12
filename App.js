import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FOODS = [
  { id: '1', name: 'Adobo' },
  { id: '2', name: 'Sinigang' },
  { id: '3', name: 'Lechon' },
  { id: '4', name: 'Halo-halo' },
  { id: '5', name: 'Pancit' },
];

// Colors matched to the Lab 6 profile card (dark bars, light gray body, sage green accent)
const LIGHT = {
  bg: '#f1f1f1',
  text: '#222222',
  sub: '#444444',
  card: '#ffffff',
  border: '#d0d0d0',
  bar: '#333333',
  accent: '#9db7a2',
  accentPressed: '#7f9c85',
  button: '#6f8f77',
};
const DARK = {
  bg: '#1c1c1c',
  text: '#f1f1f1',
  sub: '#cccccc',
  card: '#2a2a2a',
  border: '#444444',
  bar: '#333333',
  accent: '#9db7a2',
  accentPressed: '#7f9c85',
  button: '#6f8f77',
};

export default function App() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [notes, setNotes] = useState('');
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const theme = darkMode ? DARK : LIGHT;

  const inputStyle = [
    styles.input,
    { color: theme.text, borderColor: theme.border, backgroundColor: theme.card },
  ];

  // Everything above the list goes in ListHeaderComponent so the whole screen scrolls as one list.
  // It is passed as an element (not an inline component) so TextInputs keep focus while typing.
  const header = (
    <View>
      {/* Step 1: TextInput + greeting */}
      <Text style={[styles.label, { color: theme.sub }]}>Your name</Text>
      <TextInput
        style={inputStyle}
        placeholder="e.g. Juan"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name}!
      </Text>

      {/* Step 2: TextInput props */}
      <Text style={[styles.label, { color: theme.sub }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={inputStyle}
        placeholder="e.g. 19"
        placeholderTextColor="#888"
        keyboardType="numeric"
        value={age}
        onChangeText={setAge}
      />

      <Text style={[styles.label, { color: theme.sub }]}>
        Password (secureTextEntry)
      </Text>
      <TextInput
        style={inputStyle}
        placeholder="Enter password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Text style={[styles.label, { color: theme.sub }]}>
        Notes (multiline)
      </Text>
      <TextInput
        style={[inputStyle, styles.multiline]}
        placeholder="Write something..."
        placeholderTextColor="#888"
        multiline
        value={notes}
        onChangeText={setNotes}
      />

      {/* Step 3: Counter */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Counter</Text>
      <View style={styles.row}>
        <Button title="-" color={theme.button} onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
        <Button title="+" color={theme.button} onPress={() => setCount(count + 1)} />
      </View>

      {/* Step 4: Pressable (changes color while pressed) */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.resetBtn,
          { backgroundColor: pressed ? theme.accentPressed : theme.accent },
        ]}
      >
        <Text style={styles.resetText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch (Dark Mode) */}
      <View style={[styles.row, styles.switchRow]}>
        <Text style={[styles.sectionTitle, styles.noMargin, { color: theme.text }]}>
          Dark Mode
        </Text>
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#bbbbbb', true: theme.accent }}
          thumbColor="#ffffff"
        />
      </View>

      {/* Step 6: Alert */}
      <Button
        title="SHOW ALERT"
        color={theme.button}
        onPress={() =>
          Alert.alert('Hello!', 'You pressed the button', [{ text: 'OK' }])
        }
      />

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bar }]}>
      <View style={[styles.topBar, { backgroundColor: theme.bar }]}>
        <Text style={styles.barTitle}>Input Lab</Text>
        <Text style={styles.barSub}>BS Information Technology</Text>
      </View>

      <View style={[styles.body, { backgroundColor: theme.bg }]}>
        {/* Step 7: FlatList */}
        <FlatList
          data={FOODS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View
              style={[
                styles.foodItem,
                { backgroundColor: theme.card, borderColor: theme.border },
              ]}
            >
              <Text style={{ color: theme.text }}>
                {item.id}. {item.name}
              </Text>
            </View>
          )}
          ListHeaderComponent={header}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        />
      </View>

      <View style={[styles.footer, { backgroundColor: theme.bar }]}>
        <Text style={styles.footerText}>© 2026 Lorenz</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  topBar: { alignItems: 'center', paddingVertical: 14 },
  barTitle: { color: '#ffffff', fontSize: 24, fontWeight: 'bold' },
  barSub: { color: '#dddddd', fontSize: 12, marginTop: 2 },
  body: { flex: 1 },
  content: { padding: 16 },
  footer: { alignItems: 'center', paddingVertical: 12 },
  footerText: { color: '#ffffff', fontSize: 11 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 18, marginBottom: 8 },
  noMargin: { marginTop: 0, marginBottom: 0 },
  label: { fontSize: 13, marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  multiline: { height: 90, textAlignVertical: 'top' },
  greeting: { fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchRow: { marginVertical: 16 },
  count: { fontSize: 28, fontWeight: 'bold' },
  resetBtn: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  resetText: { color: '#ffffff', fontWeight: 'bold' },
  foodItem: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 6,
  },
});