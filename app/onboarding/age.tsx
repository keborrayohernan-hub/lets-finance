import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, designTop, focusRing, font, noFocusRing, outlinedCard, radius, type } from '../../src/theme';
import { PrimaryButton } from '../../src/components/ui';
import { OptionTile, StepBar } from '../../src/components/Onboarding';
import { AgeGroup, useAppState } from '../../src/state';

const AGES: AgeGroup[] = ['Under 16', '16–18', '19–24', '25+'];
const SAVE_GOAL = 'Saving up for a major purchase';
const DEBT_GOAL = 'Pay back my debt';

/** Keeps digits and one decimal point, and adds thousands commas: "2500.5" → "2,500.5". */
function formatMoney(input: string) {
  const clean = input.replace(/[^0-9.]/g, '');
  const [whole, ...rest] = clean.split('.');
  const decimals = rest.length ? '.' + rest.join('').slice(0, 2) : '';
  return whole.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',') + decimals;
}

/** "$" text field used for the goal amounts. */
function MoneyInput({ value, onChange, label, error }: { value: string; onChange: (s: string) => void; label: string; error?: boolean }) {
  const [focused, setFocused] = useState(false);
  return (
    <View style={[s.moneyField, focused && { borderColor: colors.brand50 }, error && s.fieldError]}>
      <Text style={s.dollar}>$</Text>
      <TextInput
        accessibilityLabel={label}
        value={value}
        onChangeText={(v) => onChange(formatMoney(v))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="0"
        placeholderTextColor={colors.secondary}
        keyboardType="decimal-pad"
        style={s.moneyInput}
      />
    </View>
  );
}

const GOALS = [
  'To learn and educate myself',
  'Budget my money',
  'Saving up for a major purchase',
  'Pay back my debt',
  'To stop overspending',
  'To help my business grow',
];

/** Figma "Question 1" (4:285) */
export default function AgeQuestion() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { age, setAge, goals, toggleGoal, purchaseItem, setPurchaseItem, purchaseAmount, setPurchaseAmount, debtAmount, setDebtAmount } =
    useAppState();
  const saving = goals.includes(SAVE_GOAL);
  const debt = goals.includes(DEBT_GOAL);

  // Every question must be answered before Continue works. Messages show after Continue is tapped.
  const [showErrors, setShowErrors] = useState(false);
  const amountMissing = (v: string) => !(Number(v.replace(/,/g, '')) > 0);
  const errors = {
    age: age ? null : 'Please pick your age',
    goals: goals.length ? null : 'Please pick at least one goal',
    purchaseItem: saving && !purchaseItem.trim() ? 'Please tell us what you’re saving for' : null,
    purchaseAmount: saving && amountMissing(purchaseAmount) ? 'Please enter how much you need' : null,
    debtAmount: debt && amountMissing(debtAmount) ? 'Please enter how much you need to pay back' : null,
  };
  const complete = Object.values(errors).every((e) => !e);
  const err = (k: keyof typeof errors) => (showErrors && errors[k] ? <Text style={s.error}>{errors[k]}</Text> : null);

  return (
    <KeyboardAvoidingView style={s.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="dark" />
      <View style={{ paddingTop: designTop(80, insets.top) }}>
        <StepBar step={1} />
      </View>
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.title}>How Old Are You?</Text>
        <Text style={s.subtitle}>
          Pick your age and depending on your answer, it changes how we talk about money with you!
        </Text>

        <View style={s.ageGrid}>
          {[0, 2].map((row) => (
            <View key={row} style={s.ageRow}>
              {AGES.slice(row, row + 2).map((a) => (
                <OptionTile key={a} size="age" label={a} selected={age === a} onPress={() => setAge(a)} />
              ))}
            </View>
          ))}
        </View>
        {err('age')}

        <Text style={[s.title, { marginTop: 50 }]}>What are your financial goals?</Text>
        <Text style={s.subtitle}>Pick all that applies</Text>

        <View style={s.goalGrid}>
          {[0, 2, 4].map((row) => (
            <View key={row} style={s.goalRow}>
              {GOALS.slice(row, row + 2).map((g) => (
                <OptionTile key={g} size="goal" label={g} selected={goals.includes(g)} onPress={() => toggleGoal(g)} />
              ))}
            </View>
          ))}
        </View>
        {err('goals')}

        {/* Follow-up questions for the two money goals */}
        {saving && (
          <View style={s.detail}>
            <Text style={type.header16}>Saving up for a major purchase</Text>
            <Text style={s.detailLabel}>What do you want to save up for?</Text>
            <TextInput
              accessibilityLabel="What do you want to save up for?"
              value={purchaseItem}
              onChangeText={setPurchaseItem}
              placeholder="e.g. a car, a laptop, a trip"
              placeholderTextColor={colors.secondary}
              style={[s.textInput, showErrors && errors.purchaseItem && s.fieldError]}
            />
            {err('purchaseItem')}
            <Text style={s.detailLabel}>How much money do you need?</Text>
            <MoneyInput
              label="How much money do you need?"
              value={purchaseAmount}
              onChange={setPurchaseAmount}
              error={!!(showErrors && errors.purchaseAmount)}
            />
            {err('purchaseAmount')}
          </View>
        )}
        {debt && (
          <View style={s.detail}>
            <Text style={type.header16}>Pay back my debt</Text>
            <Text style={s.detailLabel}>How much do you need to pay back?</Text>
            <MoneyInput
              label="How much do you need to pay back?"
              value={debtAmount}
              onChange={setDebtAmount}
              error={!!(showErrors && errors.debtAmount)}
            />
            {err('debtAmount')}
          </View>
        )}
      </ScrollView>
      {showErrors && !complete ? <Text style={s.summary}>Please answer every question to continue.</Text> : null}
      <PrimaryButton
        label="Continue"
        inactive={!complete}
        onPress={() => {
          if (!complete) return setShowErrors(true);
          router.push('/onboarding/bank');
        }}
        style={{ marginBottom: insets.bottom + 22, marginTop: 12 }}
      />
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingTop: 46, paddingBottom: 12 },
  title: { ...font('bold'), fontSize: 24, lineHeight: 29, color: colors.text },
  subtitle: { ...type.body14, lineHeight: 17, color: colors.muted, marginTop: 7, maxWidth: 338 },
  ageGrid: { marginTop: 28, gap: 28, paddingHorizontal: 31 },
  ageRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 20 },
  goalGrid: { marginTop: 36, gap: 38, paddingHorizontal: 4 },
  goalRow: { flexDirection: 'row', gap: 19 },
  detail: { marginTop: 32, marginHorizontal: 4, padding: 16, borderRadius: radius.xl, ...outlinedCard, borderWidth: 2, borderColor: colors.brand },
  detailLabel: { ...type.body14, color: colors.muted, marginTop: 14, marginBottom: 6 },
  textInput: {
    ...type.body16,
    ...focusRing,
    height: 48,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.xl,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
  },
  moneyField: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: radius.xl,
    paddingHorizontal: 14,
    backgroundColor: colors.white,
  },
  fieldError: { borderColor: colors.danger },
  error: { ...type.body12, color: colors.danger, marginTop: 8, marginLeft: 4 },
  summary: { ...type.body12, color: colors.danger, textAlign: 'center', marginTop: 10 },
  dollar: { ...type.header16, color: colors.muted, marginRight: 4 },
  moneyInput: { ...type.body16, flex: 1, height: '100%', ...noFocusRing },
});
