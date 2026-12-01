import React, { createContext, useContext, useMemo, useState } from 'react';
import { personas, Persona } from './data/personas';

export type AgeGroup = 'Under 16' | '16–18' | '19–24' | '25+';

export const notificationKeys = ['Payday Reminder', 'Goal Milestones', 'Overspend Alerts', 'Weekly Tips', 'New Articles'] as const;
export type NotificationKey = (typeof notificationKeys)[number];

type AppState = {
  persona: Persona;
  /** Banks picked on "Connect To Your Bank" (demo only, nothing is really connected). */
  linkedBanks: string[];
  linkBank: (name: string) => void;
  unlinkBank: (name: string) => void;
  age: AgeGroup | null;
  setAge: (a: AgeGroup) => void;
  goals: string[];
  toggleGoal: (g: string) => void;
  /** Follow-up answers for "Saving up for a major purchase" and "Pay back my debt" (dollar amounts as typed, digits only). */
  purchaseItem: string;
  setPurchaseItem: (s: string) => void;
  purchaseAmount: string;
  setPurchaseAmount: (s: string) => void;
  debtAmount: string;
  setDebtAmount: (s: string) => void;
  fullName: string;
  setFullName: (s: string) => void;
  email: string;
  setEmail: (s: string) => void;
  weeklyTips: boolean;
  setWeeklyTips: (b: boolean) => void;
  notifications: Record<NotificationKey, boolean>;
  toggleNotification: (k: NotificationKey) => void;
};

const Ctx = createContext<AppState | null>(null);

/** Which demo user the app shows when the typed name isn't Sofia or Ethan. */
export const DEFAULT_PERSONA: Persona['id'] = 'ethan';

/**
 * Picks the demo user from the name typed on "You're Almost There!":
 * a name starting with "Sofia" shows Sofia's screens, "Ethan" shows Ethan's (any capitalization).
 */
export function personaForName(fullName: string): Persona['id'] {
  const first = fullName.trim().split(/\s+/)[0]?.toLowerCase() ?? '';
  if (first === 'sofia' || first === 'sophia') return 'sofia';
  if (first === 'ethan') return 'ethan';
  return DEFAULT_PERSONA;
}

/** App-wide state: onboarding answers, profile fields and notification toggles. */
export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [age, setAge] = useState<AgeGroup | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [purchaseItem, setPurchaseItem] = useState('');
  const [purchaseAmount, setPurchaseAmount] = useState('');
  const [debtAmount, setDebtAmount] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [weeklyTips, setWeeklyTips] = useState(true);
  const [linkedBanks, setLinkedBanks] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<Record<NotificationKey, boolean>>(
    Object.fromEntries(notificationKeys.map((k) => [k, true])) as Record<NotificationKey, boolean>,
  );

  const value = useMemo<AppState>(() => {
    const persona = personas[personaForName(fullName)];
    return {
      persona,
      linkedBanks,
      linkBank: (name) => setLinkedBanks((cur) => (cur.includes(name) ? cur : [...cur, name])),
      unlinkBank: (name) => setLinkedBanks((cur) => cur.filter((b) => b !== name)),
      age,
      setAge,
      goals,
      toggleGoal: (g) => setGoals((cur) => (cur.includes(g) ? cur.filter((x) => x !== g) : [...cur, g])),
      purchaseItem,
      setPurchaseItem,
      purchaseAmount,
      setPurchaseAmount,
      debtAmount,
      setDebtAmount,
      fullName,
      setFullName,
      email,
      setEmail,
      weeklyTips,
      setWeeklyTips,
      notifications,
      toggleNotification: (k) => setNotifications((cur) => ({ ...cur, [k]: !cur[k] })),
    };
  }, [age, goals, purchaseItem, purchaseAmount, debtAmount, fullName, email, weeklyTips, notifications, linkedBanks]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState must be used inside AppStateProvider');
  return v;
}
