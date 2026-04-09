import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Image,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Comments from './Comments';

export default function HomeForYou() {
  const [showComments, setShowComments] = useState(false);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/image/video2.jpg')}
        style={styles.video}
      >
        <SafeAreaView style={{ flex: 1 }}>
          {/* RIGHT ICON */}
          <View style={styles.right}>
            <View style={styles.avatarWrapper}>
              <Image
                source={require('../assets/image/avt-foryou.png')}
                style={styles.avatar}
              />
              <View style={styles.followBtn}>
                <Text style={styles.plus}>+</Text>
              </View>
            </View>

            <View style={styles.iconBox}>
              <Ionicons name="heart" size={28} color="#fff" />
              <Text style={styles.iconText}>328.7K</Text>
            </View>

            {/* COMMENT */}
            <View style={styles.iconBox}>
              <Ionicons
                name="chatbubble"
                size={28}
                color="#fff"
                onPress={() => setShowComments(true)}
              />
              <Text style={styles.iconText}>578</Text>
            </View>

            <View style={styles.iconBox}>
              <Ionicons name="arrow-redo" size={28} color="#fff" />
              <Text style={styles.iconText}>Share</Text>
            </View>
          </View>

          {/* BOTTOM INFO */}
          <View style={styles.bottom}>
            <Text style={styles.user}>@craig_love</Text>
            <Text style={styles.caption}>
              The most satisfying job #fyp #trending
            </Text>
          </View>

          {/* MUSIC BAR */}
          <View style={styles.musicContainer}>
            <View style={styles.musicLeft}>
              <Ionicons name="musical-notes" size={16} color="#fff" />
              <Text numberOfLines={1} style={styles.musicText}>
                Roddy Roundicch - The Rou
              </Text>
            </View>

            <Image
              source={require('../assets/image/Disc.png')}
              style={styles.disc}
            />
          </View>
        </SafeAreaView>
      </ImageBackground>

      {/* 🔥 MODAL COMMENT */}
      <Modal visible={showComments} animationType="slide" transparent>
        <View style={styles.modalBg}>
          <View style={styles.modalContent}>
            <Comments onClose={() => setShowComments(false)} />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  video: { flex: 1 },
  right: {
    position: 'absolute',
    right: 10,
    bottom: 120,
    alignItems: 'center',
  },
  avatarWrapper: { alignItems: 'center', marginBottom: 0 },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#fff',
    marginBottom: 15,
  },
  followBtn: {
    position: 'absolute',
    bottom: 2,
    backgroundColor: '#ff0050',
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#000',
  },
  plus: { color: '#fff', fontSize: 14, fontWeight: 'bold', lineHeight: 16 },
  iconBox: { alignItems: 'center', marginTop: 15 },
  iconText: { color: '#fff', fontSize: 12, marginTop: 5 },
  bottom: { position: 'absolute', bottom: 65, left: 10 },
  user: { color: '#fff', fontWeight: 'bold', marginBottom: 5 },
  caption: { color: '#fff' },
  musicContainer: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    right: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  musicLeft: { flexDirection: 'row', alignItems: 'center', maxWidth: 250 },
  musicText: { color: '#fff', marginLeft: 5, fontSize: 13 },
  disc: { width: 40, height: 40, borderRadius: 20 },
  /* 🔥 MODAL STYLE */
  modalBg: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  modalContent: { height: '70%' },
});