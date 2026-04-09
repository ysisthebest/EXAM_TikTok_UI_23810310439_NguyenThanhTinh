import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import HomeFollowing from './HomeFollowing';
import HomeForYou from './HomeForYou';

const Tab = createMaterialTopTabNavigator();

export default function Home() {
  const [currentTab, setCurrentTab] = useState('Following');

  return (
    <View style={{ flex: 1, backgroundColor: '#000' }}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text
          style={currentTab === 'Following' ? styles.active : styles.inactive}
        >
          Following
        </Text>

        <Text
          style={currentTab === 'ForYou' ? styles.active : styles.inactive}
        >
          For You
        </Text>
      </View>

      {/* TAB */}
      <Tab.Navigator
        screenOptions={{
          tabBarStyle: { display: 'none' },
          swipeEnabled: true,
        }}
        screenListeners={{
          state: (e) => {
            const index = e.data.state.index;
            const routeName = e.data.state.routeNames[index];
            setCurrentTab(routeName);
          },
        }}
      >
        <Tab.Screen name="Following" component={HomeFollowing} />
        <Tab.Screen name="ForYou" component={HomeForYou} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 40,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    zIndex: 10,
  },

  active: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  inactive: {
    color: '#aaa',
    fontSize: 16,
  },
});