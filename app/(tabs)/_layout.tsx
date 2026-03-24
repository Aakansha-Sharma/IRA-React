import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: '#FFFFFF', // White text/icon on Lavender Pill
        tabBarInactiveTintColor: '#8E8E93', // Grey on White
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF', // White Background
          borderTopWidth: 0,
          borderRadius: 35, // Fully rounded ends
          position: 'absolute',
          bottom: 30,
          left: 60, // Compact width (centered)
          right: 60,
          height: 70, // Tall enough for inner pills
          elevation: 10,
          shadowColor: '#4A4E69', // Colored shadow for glow
          shadowOffset: { width: 0, height: 5 },
          shadowOpacity: 0.15, // Softer shadow for light theme
          shadowRadius: 10,
          paddingHorizontal: 10, // Spacing for inner pills
          paddingBottom: 0,
          paddingTop: 0,
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarItemStyle: {
          height: 54, // Slightly smaller than bar
          borderRadius: 27, // Fully rounded
          marginVertical: 8,
          marginHorizontal: 4,
          paddingVertical: 4,
        },
        tabBarActiveBackgroundColor: '#4A4E69', // Lavender Pill for active state (Softer than Black)
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginBottom: 2,
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: any;

          if (route.name === 'index') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'checkin') {
            iconName = focused ? 'brush' : 'brush-outline'; // 'Express' -> Brush
          } else if (route.name === 'chat') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'insights') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          }

          // You can return any component that you like here!
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="checkin"
        options={{
          title: 'Express',
          href: null, // Hiding Express/Check-In from Navbar
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          href: null,
        }}
      />
      <Tabs.Screen
        name="insights"
        options={{
          title: 'Insights',
        }}
      />

    </Tabs>
  );
}
