import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Platform, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';

/**
 * Web-only page transition. On iPhone and Android the stack navigator slides pages natively,
 * but in a browser pages swap instantly, so this fades each page in and nudges it from the right
 * whenever it comes into view. It's used as the navigators' `screenLayout`.
 */
export function ScreenTransition({ children, distance = 24 }: { children: React.ReactNode; distance?: number }) {
  if (Platform.OS !== 'web') return <>{children}</>;
  return <WebTransition distance={distance}>{children}</WebTransition>;
}

function WebTransition({ children, distance }: { children: React.ReactNode; distance: number }) {
  const focused = useIsFocused();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!focused) return;
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 260,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [focused, progress]);

  return (
    <Animated.View
      style={[
        s.fill,
        {
          opacity: progress,
          transform: [{ translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [distance, 0] }) }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const s = StyleSheet.create({ fill: { flex: 1 } });
