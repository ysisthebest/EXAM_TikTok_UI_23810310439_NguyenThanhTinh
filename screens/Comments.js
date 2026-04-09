// Comments.js
import React from 'react';
import { View, Text, StyleSheet, Image, FlatList, TextInput } from 'react-native';

const DATA = [
  { 
    id: '1', 
    user: 'martini_rond', 
    text: 'How neatly I write the date in my book', 
    likes: '8098',
    avatar: { uri: 'https://i.pravatar.cc/150?img=1' },
  },
  { 
    id: '2', 
    user: 'maxjacobs', 
    text: 'Now that’s a skill very talented', 
    likes: '5798',
    avatar: { uri: 'https://i.pravatar.cc/150?img=2' },
  },
  { 
    id: '3', 
    user: 'zackjohn', 
    text: 'Doing this would make me so anxious', 
    likes: '1023',
    avatar: { uri: 'https://i.pravatar.cc/150?img=3' },
  },
  { 
    id: '4', 
    user: 'laura_smith', 
    text: 'Absolutely agree with this!', 
    likes: '2045',
    avatar: { uri: 'https://i.pravatar.cc/150?img=4' },
  },
  { 
    id: '5', 
    user: 'john_doe', 
    text: 'Wow, impressive!', 
    likes: '987',
    avatar: { uri: 'https://i.pravatar.cc/150?img=5' },
  },
];

export default function Comments({ onClose }) {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>579 comments</Text>
        <Text style={styles.close} onPress={onClose}>✕</Text>
      </View>

      {/* LIST */}
      <FlatList
        data={DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.comment}>
            <Image
              source={item.avatar}
              style={styles.avatar}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.user}>{item.user}</Text>
              <Text style={styles.text}>{item.text}</Text>
            </View>

            <View style={styles.right}>
              <Text>♡</Text>
              <Text style={styles.like}>{item.likes}</Text>
            </View>
          </View>
        )}
      />

      {/* INPUT */}
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Add comment..."
          placeholderTextColor="#999"
          style={styles.input}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },

  title: {
    fontWeight: 'bold',
  },

  close: {
    position: 'absolute',
    right: 15,
    fontSize: 18,
  },

  comment: {
    flexDirection: 'row',
    padding: 10,
    alignItems: 'center',
  },

  avatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    marginRight: 10,
  },

  user: {
    fontWeight: 'bold',
    fontSize: 12,
  },

  text: {
    fontSize: 13,
  },

  right: {
    alignItems: 'center',
  },

  like: {
    fontSize: 10,
    color: '#555',
  },

  inputBox: {
    borderTopWidth: 1,
    borderColor: '#eee',
    padding: 10,
  },

  input: {
    backgroundColor: '#f2f2f2',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 40,
  },
});