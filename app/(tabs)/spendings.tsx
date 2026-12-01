import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, designTop, font, outlinedCard, radius, type } from '../../src/theme';
import { spendingCategories } from '../../src/data/content';
import { Icon } from '../../src/components/Icon';
import { TealHeader } from '../../src/components/TealHeader';

type Category = (typeof spendingCategories)[number];

/**
 * One spending category. Its list slides open and closed (height and fade over 320 ms, eased at both
 * ends) and the arrow turns with it, so the categories below glide down and back up instead of jumping.
 * This runs the same on iPhone, Android and the web.
 */
function CategoryRow({ c, isOpen, onToggle }: { c: Category; isOpen: boolean; onToggle: () => void }) {
  const progress = useRef(new Animated.Value(isOpen ? 1 : 0)).current;
  // Natural height of the list, measured from a copy laid out at full size.
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: isOpen ? 1 : 0,
      duration: 320,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: false, // height can't use the native driver
    }).start();
  }, [isOpen, progress]);

  return (
    <View>
      <Pressable accessibilityRole="button" accessibilityState={{ expanded: isOpen }} onPress={onToggle} style={s.category}>
        <Icon name={c.icon} />
        <View style={{ flex: 1 }}>
          <Text style={type.header16}>{c.title}</Text>
          <Text style={[type.body12, { lineHeight: 16 }]}>{c.total}</Text>
        </View>
        <Animated.View
          style={{ transform: [{ rotate: progress.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }}
        >
          <Icon name="arrowDown" />
        </Animated.View>
      </Pressable>

      <Animated.View
        style={{ height: progress.interpolate({ inputRange: [0, 1], outputRange: [0, contentHeight] }), overflow: 'hidden' }}
        accessibilityElementsHidden={!isOpen}
        importantForAccessibility={isOpen ? 'auto' : 'no-hide-descendants'}
        pointerEvents={isOpen ? 'auto' : 'none'}
      >
        <Animated.View
          style={[s.items, { opacity: progress }]}
          onLayout={(e) => setContentHeight(e.nativeEvent.layout.height)}
        >
          {c.items.map((it) => (
            <View key={it.name} style={s.item}>
              <Text style={[type.header16, { flex: 1 }]}>{it.name}</Text>
              <Text style={[type.body14, s.itemAmount]}>{it.amount}</Text>
            </View>
          ))}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

/** Figma "Spendings" (114:1810) – each category opens to show where the money went. */
export default function Spendings() {
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState<string | null>(null);

  return (
    <View style={s.screen}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: 32 }}>
        <TealHeader designHeight={210} />
        <View style={{ paddingTop: designTop(111, insets.top), paddingHorizontal: 16 }}>
          <Text style={[type.title24, { color: colors.white }]}>Spendings</Text>
          <Text style={[type.header16, { color: colors.white, marginTop: 3, maxWidth: 290 }]}>
            Check on how much you were spending this week
          </Text>
        </View>

        <View style={s.list}>
          {spendingCategories.map((c) => (
            <CategoryRow
              key={c.title}
              c={c}
              isOpen={open === c.title}
              onToggle={() => setOpen((cur) => (cur === c.title ? null : c.title))}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { marginTop: 44, gap: 24, alignSelf: 'center', width: '100%', maxWidth: 324 + 32, paddingHorizontal: 16 },
  category: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 16,
    borderRadius: radius.large,
    ...outlinedCard,
  },
  // Laid out at full size (absolute, so the closed wrapper doesn't squash it) to measure its height.
  items: { position: 'absolute', top: 0, left: 0, right: 0, paddingTop: 4 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.outline,
  },
  itemAmount: { ...font('regular'), color: colors.black, minWidth: 47, textAlign: 'right' },
});
