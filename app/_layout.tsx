import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { Platform } from 'react-native';
import { SafeAreaInsetsContext, SafeAreaProvider } from 'react-native-safe-area-context';
import { AppStateProvider } from '../src/state';
import { fontFiles } from '../src/fonts';
import { colors } from '../src/theme';
import { ScreenTransition } from '../src/components/ScreenTransition';

SplashScreen.preventAutoHideAsync().catch(() => {});

/**
 * When the web build is shown inside the phone frame (public/phone.html, an iframe), use the
 * iPhone 15 Pro Max safe areas from the Figma frames: 59 pt status bar, 34 pt home indicator.
 */
const inPhoneFrame = Platform.OS === 'web' && typeof window !== 'undefined' && window.self !== window.top;
const PHONE_INSETS = { top: 59, bottom: 34, left: 0, right: 0 };

export default function RootLayout() {
  const [loaded, error] = useFonts(fontFiles);

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => {});
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <SafeAreaProvider>
      <SafeAreaInsetsContext.Consumer>
        {(insets) => (
          <SafeAreaInsetsContext.Provider value={inPhoneFrame ? PHONE_INSETS : insets}>
            <AppStateProvider>
              {/* Pages slide in from the right; the dashboard (tabs) fades in after Create Account. */}
              <Stack
                screenOptions={{
                  headerShown: false,
                  contentStyle: { backgroundColor: colors.background },
                  animation: 'slide_from_right',
                  animationDuration: 300,
                  gestureEnabled: true,
                }}
                screenLayout={({ children }) => <ScreenTransition>{children}</ScreenTransition>}
              >
                <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
              </Stack>
            </AppStateProvider>
          </SafeAreaInsetsContext.Provider>
        )}
      </SafeAreaInsetsContext.Consumer>
    </SafeAreaProvider>
  );
}
