// AppNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import Home from '../screens/Home'; // feed video
// import Comments from '../screens/Comments'; // không dùng nữa cho Inbox
// BlankScreen sẽ dùng cho Discover, Inbox, Me

const Tab = createBottomTabNavigator();

// --- BlankScreen Component ---
function BlankScreen({ name }) {
  return (
    <View style={styles.blankContainer}>
      <Text style={styles.blankText}>{name} Screen</Text>
    </View>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
      }}
    >
      {/* HOME */}
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="home" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />

      {/* DISCOVER */}
      <Tab.Screen
        name="Discover"
        children={() => <BlankScreen name="Discover" />}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="search" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />

      {/* NÚT + */}
      <Tab.Screen
        name="Add"
        component={Home} // vẫn giữ Home để mở modal thêm video, nếu bạn muốn riêng thì tạo AddScreen
        options={{
          tabBarLabel: '',
          tabBarIcon: () => (
            <View style={styles.addWrapper}>
              <View style={styles.addBtn}>
                <Text style={styles.plus}>+</Text>
              </View>
            </View>
          ),
        }}
      />

      {/* INBOX */}
      <Tab.Screen
        name="Inbox"
        children={() => <BlankScreen name="Inbox" />}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="chatbox" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />

      {/* ME */}
      <Tab.Screen
        name="Me"
        children={() => <BlankScreen name="Me" />}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons name="person" size={22} color={focused ? '#fff' : '#aaa'} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#000',
    borderTopWidth: 0,
    height: 65,
  },
  label: {
    fontSize: 10,
    color: '#aaa',
    marginBottom: 5,
  },
  addWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtn: {
    width: 45,
    height: 30,
    backgroundColor: '#fff',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderLeftWidth: 5,
    borderLeftColor: '#00f2ea',
    borderRightWidth: 5,
    borderRightColor: '#ff0050',
  },
  plus: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  blankContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  blankText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
});