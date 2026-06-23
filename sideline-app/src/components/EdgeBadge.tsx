import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, radius } from '../theme';

type Props = { edge: string };

// The green "your edge" pill shown on each bet card.
export default function EdgeBadge({ edge }: Props) {
  return (
    <View style={styles.badge}>
      <Text style={styles.value}>{edge}</Text>
      <Text style={styles.label}>your edge</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 82,
    borderRadius: radius.md,
    backgroundColor: colors.greenDeep,
    borderWidth: 1.2,
    borderColor: colors.greenDk,
    paddingVertical: 6,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  value: { color: colors.green, fontSize: 21, fontWeight: '700' },
  label: { color: colors.sub, fontSize: 9, marginTop: -1 },
});
