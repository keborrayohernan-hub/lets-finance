import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, designTop, font, noFocusRing, outlinedCard, radius, type } from '../../src/theme';
import { images } from '../../src/images';
import { Icon } from '../../src/components/Icon';
import { ArticleCard, articleSections, featuredArticle, glossary } from '../../src/data/content';

type Mode = 'articles' | 'terms';

/** Figma "Article (Lets learn)" (2139:2048) and the glossary screens "A-C" … "R-W" */
export default function Learn() {
  const insets = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode>('articles');

  return (
    <View style={s.screen}>
      <StatusBar style="dark" />
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ paddingTop: designTop(111, insets.top), paddingBottom: 40 }}>
        <View style={{ paddingHorizontal: 22 }}>
          <Text style={type.title24}>Let’s Learn!</Text>
          <Text style={[type.header16, s.subtitle, mode === 'terms' && { color: colors.muted }]}>
            {mode === 'articles'
              ? 'Here are some articles to help you understand finances better.'
              : 'Here are some financial terms to help you familiarize with their meanings.'}
          </Text>
          <Segmented mode={mode} onChange={setMode} />
        </View>
        {mode === 'articles' ? <Articles /> : <Terms />}
      </ScrollView>
    </View>
  );
}

/** "Articles | Financial Terms" pill switch (342 × 51). */
function Segmented({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <View style={s.segment}>
      <View style={[s.segmentPill, mode === 'articles' ? { left: 0, width: 119 } : { right: 0, width: 203 }]} />
      <Pressable style={[s.segmentHit, { width: 119 }]} onPress={() => onChange('articles')}>
        <Text style={[type.header16, { color: mode === 'articles' ? colors.white : colors.black }]}>Articles</Text>
      </Pressable>
      <Pressable style={[s.segmentHit, { flex: 1 }]} onPress={() => onChange('terms')}>
        <Text style={[type.header16, { color: mode === 'terms' ? colors.white : colors.black }]}>Financial Terms</Text>
      </Pressable>
    </View>
  );
}

function Articles() {
  const router = useRouter();
  const open = (c: ArticleCard) => router.push(`/article/${c.articleId}`);
  return (
    <View style={{ paddingHorizontal: 20 }}>
      <Text style={[type.title24, s.sectionTitle, { marginTop: 58 }]}>Article of The Week!</Text>
      <Pressable onPress={() => open(featuredArticle)} style={s.featured}>
        <Image source={images[featuredArticle.image]} style={s.featuredImage} resizeMode="cover" />
        <Text style={[type.header14, { marginTop: 16 }]}>{featuredArticle.title}</Text>
        <Text style={[type.body12, { marginTop: 11 }]}>{featuredArticle.author}</Text>
      </Pressable>

      {articleSections.map((sec, si) => (
        <View key={sec.title}>
          <Text style={[type.title24, s.sectionTitle, { marginTop: si === 0 ? 29 : 35 }]}>{sec.title}</Text>
          <View style={s.cardRow}>
            {sec.cards.map((c) => (
              <Pressable key={c.articleId} onPress={() => open(c)} style={s.card}>
                <Image source={images[c.image]} style={s.cardImage} resizeMode="cover" />
                <Text style={[type.header14, s.cardTitle]}>{c.title}</Text>
                <Text style={[type.label11, s.cardAuthor]}>{c.author}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

/** Terms whose name matches; if none do, terms whose definition mentions the words. */
function searchGlossary(query: string) {
  const q = query.trim().toLowerCase();
  const all = glossary.flatMap((r) => r.sections);
  const pick = (key: 'term' | 'definition') =>
    all
      .map((sec) => ({ ...sec, terms: sec.terms.filter((t) => t[key].toLowerCase().includes(q)) }))
      .filter((sec) => sec.terms.length > 0);
  const byName = pick('term');
  return byName.length ? byName : pick('definition');
}

function Terms() {
  const [range, setRange] = useState(0);
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const searching = query.trim() !== '';
  const sections = useMemo(() => (searching ? searchGlossary(query) : glossary[range].sections), [searching, query, range]);
  return (
    <View>
      <Text style={[type.header18, { marginTop: 40, marginLeft: 25 }]}>Search Term</Text>
      <View style={[s.search, focused && { borderColor: colors.brand50 }]}>
        <Icon name="search" color={colors.border} />
        <TextInput
          accessibilityLabel="Search Term"
          value={query}
          onChangeText={setQuery}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCorrect={false}
          returnKeyType="search"
          style={s.searchInput}
        />
        {searching && (
          <Pressable accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10} onPress={() => setQuery('')}>
            <Text style={[type.body12, { color: colors.muted }]}>Clear</Text>
          </Pressable>
        )}
      </View>
      <Text style={[type.title24, { marginTop: 28, paddingHorizontal: 20 }]}>Financial Terms!</Text>
      <ScrollView horizontal keyboardShouldPersistTaps="handled" showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
        {glossary.map((r, i) => {
          // A search looks through every letter, so no range is highlighted. Picking one ends the search.
          const selected = !searching && i === range;
          return (
            <Pressable
              key={r.range}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => {
                setQuery('');
                setRange(i);
              }}
              style={[s.chip, selected && { backgroundColor: colors.brand, borderColor: colors.brand }]}
            >
              <Text style={[type.header14, selected && { color: colors.white }]}>{r.range.replace('-', '–')}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={{ paddingHorizontal: 30 }}>
        {sections.length === 0 && (
          <Text style={[type.body14, { color: colors.muted, marginTop: 26 }]}>No terms match “{query.trim()}”.</Text>
        )}
        {sections.map((sec) => (
          <View key={sec.letter} style={{ marginTop: 26 }}>
            <Text style={type.title24}>{sec.letter}</Text>
            {sec.terms.map((t, ti) => (
              <View key={t.term} style={{ marginTop: ti === 0 ? 22 : 36, paddingLeft: 9 }}>
                <Text style={type.header18}>{t.term}</Text>
                <Text style={[type.body14, s.definition]}>{t.definition}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  subtitle: { marginTop: 3, maxWidth: 338, minHeight: 36 },
  segment: {
    marginTop: 25,
    width: 342,
    maxWidth: '100%',
    height: 51,
    borderRadius: radius.circular,
    backgroundColor: colors.fill,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  segmentPill: { position: 'absolute', top: 0, bottom: 0, borderRadius: radius.circular, backgroundColor: colors.brand },
  segmentHit: { alignItems: 'center', justifyContent: 'center' },
  sectionTitle: { marginLeft: 3, marginBottom: 10 },
  featured: {
    width: 314,
    maxWidth: '100%',
    height: 222,
    borderRadius: radius.xl,
    ...outlinedCard,
    borderWidth: 2,
    overflow: 'hidden',
    paddingHorizontal: 12,
  },
  featuredImage: { width: 314, height: 128, marginHorizontal: -12 },
  cardRow: { flexDirection: 'row', gap: 20 },
  card: { flex: 1, height: 190, borderRadius: radius.xl, ...outlinedCard, overflow: 'hidden' },
  cardImage: { width: '100%', height: 91 },
  cardTitle: { paddingHorizontal: 6, marginTop: 9 },
  cardAuthor: { color: colors.text, paddingHorizontal: 6, position: 'absolute', bottom: 22, left: 0, right: 0 },
  chips: { gap: 20, paddingHorizontal: 20, paddingTop: 40 },
  chip: { minWidth: 99, height: 37, borderRadius: radius.xl, borderWidth: 2, borderColor: colors.outline, alignItems: 'center', justifyContent: 'center' },
  search: {
    marginTop: 12,
    marginLeft: 20,
    marginRight: 20,
    maxWidth: 349,
    height: 33,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 7,
    paddingRight: 12,
  },
  searchInput: { ...font('regular'), fontSize: 16, color: colors.text, flex: 1, minWidth: 0, height: '100%', paddingVertical: 0, ...noFocusRing },
  definition: { marginTop: 9, maxWidth: 371 },
});
