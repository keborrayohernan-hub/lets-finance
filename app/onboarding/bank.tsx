import React, { useMemo, useState } from 'react';
import { FlatList, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, designTop, focusRing, font, outlinedCard, radius, type } from '../../src/theme';
import { PrimaryButton, SecondaryButton } from '../../src/components/ui';
import { StepBar } from '../../src/components/Onboarding';
import { Icon } from '../../src/components/Icon';
import { Bank, bankInitials, banks } from '../../src/data/banks';
import { useAppState } from '../../src/state';

/** The bank's logo in a white circle, or a colored circle with its initials when there's no logo. */
function BankBadge({ bank, size = 36 }: { bank: Bank; size?: number }) {
  if (bank.logo) {
    return (
      <View style={[s.logoWrap, { width: size, height: size, borderRadius: size / 2 }]}>
        <Image source={bank.logo} style={{ width: size, height: size }} resizeMode="contain" accessibilityLabel={bank.name} />
      </View>
    );
  }
  return (
    <View style={[s.badge, { width: size, height: size, borderRadius: size / 2, backgroundColor: bank.color }]}>
      <Text style={[s.badgeText, { fontSize: size * 0.36 }]}>{bankInitials(bank.name)}</Text>
    </View>
  );
}

/** Figma "Question 2" (4:267), plus a list of real banks to pick from. */
export default function BankQuestion() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { linkedBanks, linkBank, unlinkBank } = useAppState();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState('');
  // At least one bank must be connected before Continue works. The message shows after Continue is tapped.
  const [showError, setShowError] = useState(false);
  const hasBank = linkedBanks.length > 0;

  const byName = (name: string) => banks.find((b) => b.name === name)!;
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return banks.filter((b) => !linkedBanks.includes(b.name) && (!q || b.name.toLowerCase().includes(q)));
  }, [query, linkedBanks]);

  const openPicker = () => {
    setQuery('');
    setPickerOpen(true);
  };

  return (
    <View style={s.screen}>
      <StatusBar style="dark" />
      <View style={{ paddingTop: designTop(80, insets.top) }}>
        <StepBar step={2} />
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={s.content}>
        <Text style={s.title}>Connect To Your Bank</Text>
        <Text style={s.subtitle}>When connecting to your bank account, we’ll be able to help you out with your goal!</Text>

        {linkedBanks.length === 0 ? (
          <Pressable accessibilityRole="button" onPress={openPicker} style={[s.card, { marginTop: 52 }, showError && s.cardError]}>
            <Icon name="bank" />
            <Text style={[type.header16, { lineHeight: 20, flex: 1 }]}>Your Bank Account</Text>
            <Text style={[type.body12, { color: colors.muted }]}>Choose</Text>
          </Pressable>
        ) : null}
        {!hasBank && showError ? <Text style={s.error}>Please connect at least one bank to continue</Text> : null}
        {!hasBank ? null : (
          <View style={{ marginTop: 52, gap: 21 }}>
            {linkedBanks.map((name) => (
              <View key={name} style={[s.card, s.linked]}>
                <BankBadge bank={byName(name)} />
                <View style={{ flex: 1 }}>
                  <Text style={[type.header16, { lineHeight: 20 }]} numberOfLines={1}>
                    {name}
                  </Text>
                  <Text style={[type.body12, { color: colors.success, marginTop: 2 }]}>✓ Connected</Text>
                </View>
                <Pressable accessibilityLabel={`Remove ${name}`} hitSlop={10} onPress={() => unlinkBank(name)}>
                  <Text style={[type.body12, { color: colors.muted }]}>Remove</Text>
                </Pressable>
              </View>
            ))}
          </View>
        )}

        <Pressable accessibilityRole="button" onPress={openPicker} style={[s.card, { marginTop: 21 }]}>
          <Icon name="add" color="#1C1B1F" />
          <Text style={[type.header16, { lineHeight: 20, color: colors.black }]}>Add Another Bank Account</Text>
        </Pressable>
      </ScrollView>

      <View style={{ gap: 13, marginBottom: insets.bottom + 6, paddingTop: 8 }}>
        <PrimaryButton
          label="Continue"
          inactive={!hasBank}
          onPress={() => (hasBank ? router.push('/onboarding/account') : setShowError(true))}
        />
        <SecondaryButton label="Back" onPress={() => router.back()} />
      </View>

      {/* Bank picker sheet */}
      <Modal visible={pickerOpen} animationType="slide" transparent onRequestClose={() => setPickerOpen(false)}>
        <View style={s.backdrop}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setPickerOpen(false)} accessibilityLabel="Close" />
          <View style={[s.sheet, { paddingBottom: insets.bottom + 16 }]}>
            <View style={s.grabber} />
            <View style={s.sheetHeader}>
              <Text style={type.title24}>Choose your bank</Text>
              <Pressable hitSlop={12} onPress={() => setPickerOpen(false)}>
                <Text style={type.header14}>Cancel</Text>
              </Pressable>
            </View>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search banks"
              placeholderTextColor={colors.muted}
              style={s.search}
              autoCorrect={false}
            />
            <FlatList
              data={results}
              keyExtractor={(b) => b.name}
              keyboardShouldPersistTaps="handled"
              style={{ flexGrow: 0 }}
              contentContainerStyle={{ gap: 10, paddingBottom: 8 }}
              ListEmptyComponent={
                <Text style={[type.body14, { color: colors.muted, textAlign: 'center', marginTop: 24 }]}>
                  No banks match “{query}”.
                </Text>
              }
              renderItem={({ item }) => (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    linkBank(item.name);
                    setPickerOpen(false);
                  }}
                  style={({ pressed }) => [s.bankRow, pressed && { backgroundColor: colors.brandTint }]}
                >
                  <BankBadge bank={item} />
                  <View style={{ flex: 1 }}>
                    <Text style={type.header16}>{item.name}</Text>
                    <Text style={[type.body12, { color: colors.muted, marginTop: 2 }]}>{item.type}</Text>
                  </View>
                  <Icon name="add" size={20} color={colors.muted} />
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 103, paddingHorizontal: 20, paddingBottom: 24 },
  title: { ...font('bold'), fontSize: 24, lineHeight: 29, color: colors.text },
  subtitle: { ...type.body14, lineHeight: 17, color: colors.muted, marginTop: 7, maxWidth: 338 },
  card: {
    height: 82,
    marginHorizontal: 12,
    borderRadius: radius.xl,
    backgroundColor: colors.fill,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 20,
  },
  cardError: { borderColor: colors.danger, borderWidth: 2 },
  error: { ...type.body12, color: colors.danger, marginTop: 8, marginLeft: 16 },
  linked: { backgroundColor: colors.white, borderColor: colors.brand, borderWidth: 2 },
  badge: { alignItems: 'center', justifyContent: 'center' },
  logoWrap: { overflow: 'hidden', ...outlinedCard, alignItems: 'center', justifyContent: 'center' },
  badgeText: { ...font('bold'), color: colors.white },
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(31, 41, 55, 0.35)' },
  sheet: {
    maxHeight: '80%',
    backgroundColor: colors.background,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.outline, marginBottom: 14 },
  sheetHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  search: {
    ...type.body16,
    ...focusRing,
    height: 46,
    flexShrink: 0,
    marginTop: 16,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.xl,
    paddingHorizontal: 16,
    backgroundColor: colors.white,
  },
  bankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: radius.xl,
    ...outlinedCard,
  },
});
