import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, DESIGN_STATUS_BAR, font, type } from '../../src/theme';
import { images } from '../../src/images';
import { articles, TextSegment } from '../../src/data/content';
import { Icon } from '../../src/components/Icon';
import { PrimaryButton } from '../../src/components/ui';

/** Back is black on these two photos and white on the rest (as in Figma). */
const DARK_BACK = ['beginner', 'k401'];
/** Photos dark enough at the top to need a white status bar. Keep in step with LIGHT in public/phone.html. */
const LIGHT_STATUS = ['college', 'teen_saving'];

function Segments({ segments }: { segments: TextSegment[] }) {
  return segments.map((sg, j) => (
    <Text key={j} style={sg.b ? font('bold') : undefined}>
      {sg.t}
    </Text>
  ));
}

/** Figma article pages ("beginner article", "401(K) article", … 7 in total). */
export default function ArticleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const a = articles[id ?? ''] ?? articles.beginner;
  const darkPhoto = LIGHT_STATUS.includes(a.id);
  const [pastPhoto, setPastPhoto] = useState(false);
  const backColor = DARK_BACK.includes(a.id) ? colors.black : colors.white;
  const headerHeight = 287 - DESIGN_STATUS_BAR + insets.top;

  return (
    <View style={s.screen}>
      <StatusBar style={darkPhoto && !pastPhoto ? 'light' : 'dark'} />
      <ScrollView
        scrollEventThrottle={32}
        onScroll={(e) => setPastPhoto(e.nativeEvent.contentOffset.y > headerHeight - insets.top / 2)}
        contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
      >
        <View style={{ height: headerHeight, overflow: 'hidden' }}>
          <Image source={images[a.image]} style={{ width: '100%', height: headerHeight }} resizeMode="cover" />
          <Pressable accessibilityLabel="Back" hitSlop={12} onPress={() => router.back()} style={s.back}>
            <Icon name="back" color={backColor} size={20} />
            <Text style={[type.body14, { color: backColor }]}>Back</Text>
          </Pressable>
        </View>

        <View style={s.body}>
          <Text style={[type.title24, { marginTop: 44 }]}>{a.title}</Text>
          <Text style={[type.body12, { color: colors.black, marginTop: 14 }]}>Written by {a.author}</Text>

          <View style={{ marginTop: 20 }}>
            {a.blocks.map((b, i) =>
              b.type === 'h' ? (
                <Text key={i} style={[b.size >= 24 ? type.title24 : type.header18, s.heading]}>
                  {b.text}
                </Text>
              ) : b.type === 'ul' ? (
                <View key={i} style={{ marginTop: 6 }}>
                  {b.items.map((item, j) => (
                    <View key={j} style={s.listItem}>
                      <Text style={[type.body12, s.bullet]}>{b.ordered ? `${j + 1}.` : '•'}</Text>
                      <Text style={[type.body12, { flex: 1 }]}>
                        <Segments segments={item} />
                      </Text>
                    </View>
                  ))}
                </View>
              ) : (
                <Text key={i} style={s.paragraph}>
                  <Segments segments={b.segments} />
                </Text>
              ),
            )}
          </View>

          <Text style={[type.header16, s.quizPrompt]}>Let’s test what you’ve learned so far! Take this quiz to find out</Text>
          <PrimaryButton label="Start Quiz!" large onPress={() => router.push(`/quiz/${a.quiz}`)} style={{ height: 54, marginTop: 12 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  back: { position: 'absolute', left: 8, bottom: 4, flexDirection: 'row', alignItems: 'center', gap: 2, padding: 4 },
  body: { paddingHorizontal: 20 },
  heading: { marginTop: 18, marginBottom: 4 },
  paragraph: { ...type.body12, marginTop: 14 },
  listItem: { flexDirection: 'row' },
  bullet: { width: 18, textAlign: 'center' },
  quizPrompt: { marginTop: 48, textAlign: 'center', paddingHorizontal: 19 },
});
