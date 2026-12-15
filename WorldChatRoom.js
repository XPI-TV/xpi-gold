/** ^ TAP HERE
 * XPI-GOLD WORLD CHAT ROOM
 * Black Gold Luxury Edition - Real-time Global Chat
 * Author: XPI-TV
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Image,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const WORLD_CHAT_ROOM = () => {
  const [messages, setMessages] = useState([
    { id: '1', user: 'XPI System', text: '🌍 Welcome to XPI-GOLD World Chat Room! 💎', time: '21:00', isGold: true },
    { id: '2', user: 'Gold Member', text: 'This luxury chat is 🔥', time: '21:01', isGold: false },
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    
    const newMsg = {
      id: Date.now().toString(),
      user: 'You',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isGold: true,
      isMe: true
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />
      
      {/* Header - Black Gold Luxury */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.headerTitle}>XPI-GOLD</Text>
          <Text style={styles.headerSub}>WORLD CHAT ROOM 🌍</Text>
        </View>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE • {messages.length} online</Text>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        style={styles.list}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        renderItem={({ item }) => (
          <View style={[styles.msgRow, item.isMe && styles.msgMeRow]}>
            <View style={[styles.msgBubble, item.isMe ? styles.bubbleMe : styles.bubbleOther, item.isGold && !item.isMe && styles.bubbleGold]}>
              <View style={styles.msgHeader}>
                <Text style={[styles.userName, item.isGold && styles.userGold]}>{item.user}</Text>
                <Text style={styles.msgTime}>{item.time}</Text>
              </View>
              <Text style={[styles.msgText, item.isMe && styles.msgTextMe]}>{item.text}</Text>
            </View>
          </View>
        )}
      />

      {/* Input - Luxury */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Type message in World Chat..."
              placeholderTextColor="#8a7a5a"
              value={input}
              onChangeText={setInput}
              multiline
            />
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <Ionicons name="send" size={20} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  header: {
    backgroundColor: '#000',
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#D4AF37',
  },
  headerLeft: {},
  headerTitle: { color: '#D4AF37', fontSize: 18, fontWeight: '900', letterSpacing: 2 },
  headerSub: { color: '#fff', fontSize: 12, fontWeight: '600', letterSpacing: 1, marginTop: 2 },
  liveBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1a', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, borderWidth: 1, borderColor: '#D4AF37' },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00ff88', marginRight: 6 },
  liveText: { color: '#D4AF37', fontSize: 10, fontWeight: '700' },
  list: { flex: 1, padding: 15 },
  msgRow: { marginBottom: 12, alignItems: 'flex-start' },
  msgMeRow: { alignItems: 'flex-end' },
  msgBubble: { maxWidth: '80%', padding: 12, borderRadius: 18, borderWidth: 1 },
  bubbleOther: { backgroundColor: '#1a1a1a', borderColor: '#2a2a2a', borderBottomLeftRadius: 4 },
  bubbleMe: { backgroundColor: '#D4AF37', borderColor: '#D4AF37', borderBottomRightRadius: 4 },
  bubbleGold: { borderColor: '#D4AF37', borderWidth: 1.5 },
  msgHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  userName: { color: '#888', fontSize: 11, fontWeight: '700' },
  userGold: { color: '#D4AF37' },
  msgTime: { color: '#666', fontSize: 10, marginLeft: 10 },
  msgText: { color: '#fff', fontSize: 14, lineHeight: 20 },
  msgTextMe: { color: '#000', fontWeight: '600' },
  inputContainer: { backgroundColor: '#000', padding: 12, borderTopWidth: 1, borderTopColor: '#D4AF37' },
  inputWrapper: { flexDirection: 'row', alignItems: 'flex-end', backgroundColor: '#1a1a1a', borderRadius: 25, paddingHorizontal: 15, paddingVertical: 8, borderWidth: 1, borderColor: '#333' },
  textInput: { flex: 1, color: '#fff', fontSize: 15, maxHeight: 100, paddingVertical: 8 },
  sendBtn: { backgroundColor: '#D4AF37', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginLeft: 10 },
});

export default WORLD_CHAT_ROOM;
