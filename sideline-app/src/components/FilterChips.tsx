import React from 'react';
import { ScrollView, Pressable, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import { filterChips } from '../data';

// Horizontally scrollable casual filters (replaces the dense desktop filter wall).
export default function FilterChips() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {filterChips.map((c) => {
        const active = c.active;
        return (
          <Pressable
            key={c.id}
            style={[
              styles.chip,
              { backgroundColor: active ? colors.greenDeep : colors.chip,
                borderColor: active ? colors.greenDk : colors.chipBorder },
            ]}
          >
            <Text style={[styles.label, { color: active ? colors.green : colors.sub }]}>
              {c.label}
            </Text>
            {c.dropdown && (
              <Ionicons
                name="chevron-down"
                size={13}
                color={active ? colors.green : colors.sub}
                style={styles.caret}
              />
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { paddingHorizontal: spacing.xl, gap: 9, paddingVertical: 2 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  label: { fontSize: 12, fontWeight: '600' },
  caret: { marginLeft: 5 },
});
