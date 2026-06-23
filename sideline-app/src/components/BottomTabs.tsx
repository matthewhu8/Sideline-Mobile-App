import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

export type TabKey = 'feed' | 'tracker' | 'explore' | 'you';

type TabDef = { key: TabKey; label: string; icon: keyof typeof Ionicons.glyphMap };

const TABS: TabDef[] = [
  { key: 'feed', label: 'Feed', icon: 'flash' },
  { key: 'tracker', label: 'Tracker', icon: 'stats-chart' },
  { key: 'explore', label: 'Explore', icon: 'search' },
  { key: 'you', label: 'You', icon: 'person' },
];

type Props = {
  active: TabKey;
  onChange: (key: TabKey) => void;
  bottomInset: number;
};

export default function BottomTabs({ active, onChange, bottomInset }: Props) {
  return (
    <View style={[styles.bar, { paddingBottom: Math.max(bottomInset, 8) }]}>
      {TABS.map((t) => {
        const on = t.key === active;
        const color = on ? colors.green : colors.muted;
        return (
          <Pressable key={t.key} style={styles.tab} onPress={() => onChange(t.key)}>
            <Ionicons name={t.icon} size={22} color={color} />
            <Text style={[styles.label, { color, fontWeight: on ? '700' : '400' }]}>
              {t.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#0A100E',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
  },
  tab: { flex: 1, alignItems: 'center', gap: 3 },
  label: { fontSize: 10.5 },
});
