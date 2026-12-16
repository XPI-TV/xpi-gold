import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, SafeAreaView } from 'react-native';

// ======= ADJUST HERE - CHANGE ANYTHING YOU WANT =======
const APP_NAME = "XPI GOLD"; // Change app name here
const APP_COLOR = "#FFD700"; // Gold color - change to any color
const WELCOME_MSG = "Welcome to XPI GOLD World Chat! 🌍";
// =====================================================

export default function WorldChatRoom() {
  const [messages, setMessages] = useState([
    { id: '1', user: 'XPI Admin', text: WELCOME_MSG },
    { id: '2', user: 'Gold Member', text: 'Hello everyone! 🔥' },
  ]);
  const [input, setInput] = useState('');
  const [username, setUsername] = useState('Guest');

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), user: username, text: input }]);
    setInput('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{APP_NAME}</Text>
        <Text style={styles.subtitle}>World Chat Room 🌍</Text>
      </View>

      <View style={styles.userBox}>
        <Text style={styles.label}>Your Name:</Text>
        <TextInput style={styles.nameInput} value={username} onChangeText={setUsername} placeholder="Enter your name" />
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        style={styles.list}
        renderItem={({ item }) => (
          <View style={styles.msgBox}>
            <Text style={styles.user}>{item.user}</Text>
            <Text style={styles.msg}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type message..." />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: { backgroundColor: APP_COLOR, padding: 20, alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#000' },
  subtitle: { fontSize: 14, color: '#333' },
  userBox: { flexDirection: 'row', alignItems: 'center', padding: 10, backgroundColor: '#1a1a1a' },
  label: { color: '#fff', marginRight: 10 },
  nameInput: { flex: 1, backgroundColor: '#fff', borderRadius: 8, padding: 8 },
  list: { flex: 1, padding: 10 },
  msgBox: { backgroundColor: '#222', padding: 10, borderRadius: 10, marginBottom: 8 },
  user: { color: APP_COLOR, fontWeight: 'bold' },
  msg: { color: '#fff', marginTop: 2 },
  inputRow: { flexDirection: 'row', padding: 10, backgroundColor: '#1a1a1a' },
  input: { flex: 1, backgroundColor: '#fff', borderRadius: 20, paddingHorizontal: 15 },
  sendBtn: { backgroundColor: APP_COLOR, borderRadius: 20, paddingHorizontal: 20, justifyContent: 'center', marginLeft: 8 },
  sendText: { fontWeight: 'bold', color: '#000' },
});
