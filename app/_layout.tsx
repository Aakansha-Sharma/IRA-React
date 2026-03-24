import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import 'react-native-reanimated';
import { SessionProvider, useSession } from '../ctx/ctx';

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync().catch(() => {
  /* reloading the app might trigger some race conditions, ignore them */
});

export const unstable_settings = {
  anchor: '(tabs)',
};

function RootLayoutNav() {
  const { session, isLoading, onboardingComplete } = useSession();
  const segments = useSegments();
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait for session to load
    if (!isLoading) {
      setIsReady(true);
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === 'auth';
    const inOnboardingGroup = segments[0] === 'onboarding';
    const inTabsGroup = segments[0] === '(tabs)';

    // Navigation Logic:
    // 1. No Session -> Redirect to SignIn (unless already in Auth or on Welcome)
    // 2. Session but Incomplete Onboarding -> Redirect to Avatar (unless already there)
    // 3. Session & Complete Onboarding -> Redirect to Home

    if (!session) {
      // User is not signed in
      // If they are trying to access protected areas, redirect
      if (inTabsGroup || (inOnboardingGroup && segments[1] === 'avatar-selection')) {
        router.replace('/onboarding/welcome');
      }
    } else if (session && !onboardingComplete) {
      // User is signed in but needs to pick avatar
      if (inTabsGroup) {
        router.replace('/onboarding/avatar-selection');
      }
    } else if (session && onboardingComplete) {
      // User is all set
      if (inAuthGroup || inOnboardingGroup) {
        router.replace('/(tabs)');
      }
    }

  }, [session, onboardingComplete, segments, isLoading]);

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SessionProvider>
      <RootLayoutNav />
    </SessionProvider>
  );
}
