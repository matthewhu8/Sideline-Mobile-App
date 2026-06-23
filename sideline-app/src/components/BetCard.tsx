import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';
import EdgeBadge from './EdgeBadge';
import type { EvBet } from '../data';

type Props = {
  bet: EvBet;
  onPressBet?: (bet: EvBet) => void;
};

// A single positive-EV bet, rendered as a scannable card.
export default function BetCard({ bet, onPressBet }: Props) {
  return (
    <LinearGradient
      colors={[colors.cardHi, colors.card] as const}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={styles.leaguePill}>
          <Text style={styles.leagueText}>{bet.league}</Text>
        </View>
        <Text style={styles.when}>{bet.when}</Text>
        <View style={styles.spacer} />
        <EdgeBadge edge={bet.edge} />
      </View>

      <Text style={styles.bet}>{bet.bet}</Text>
      <Text style={styles.game}>{bet.game}</Text>

      <View style={styles.divider} />

      <View style={styles.bottomRow}>
        <View style={styles.oddsBlock}>
          <View style={styles.oddsLine}>
            <Text style={styles.odds}>{bet.odds}</Text>
            <Text style={styles.atBook}>at {bet.book}</Text>
          </View>
          <Text style={styles.payout}>{bet.payout}</Text>
          <Text style={styles.trust}>
            True price {bet.fair}  ·  {bet.books} books agree
          </Text>
        </View>

        <Pressable
          onPress={() => onPressBet?.(bet)}
          style={({ pressed }) => [styles.ctaWrap, pressed && styles.ctaPressed]}
        >
          <LinearGradient colors={['#33F08A', colors.greenDk] as const} style={styles.cta}>
            <Text style={styles.ctaText}>Bet now</Text>
            <Ionicons name="arrow-forward" size={15} color={colors.onGreen} />
          </LinearGradient>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg + 2,
    marginBottom: 13,
  },
  topRow: { flexDirection: 'row', alignItems: 'center' },
  leaguePill: {
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    borderRadius: radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  leagueText: { color: colors.sub, fontSize: 10.5, fontWeight: '700' },
  when: { color: colors.muted, fontSize: 11.5, marginLeft: 10 },
  spacer: { flex: 1 },
  bet: { color: colors.text, fontSize: 17.5, fontWeight: '700', marginTop: 14 },
  game: { color: colors.sub, fontSize: 12.5, marginTop: 5 },
  divider: { height: 1, backgroundColor: colors.border, opacity: 0.8, marginVertical: 14 },
  bottomRow: { flexDirection: 'row', alignItems: 'center' },
  oddsBlock: { flex: 1 },
  oddsLine: { flexDirection: 'row', alignItems: 'baseline' },
  odds: { color: colors.text, fontSize: 22, fontWeight: '700' },
  atBook: { color: colors.text, fontSize: 12.5, fontWeight: '700', marginLeft: 10 },
  payout: { color: colors.muted, fontSize: 10.5, marginTop: 2 },
  trust: { color: colors.muted, fontSize: 10, marginTop: 6 },
  ctaWrap: { borderRadius: radius.pill },
  ctaPressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: radius.pill,
  },
  ctaText: { color: colors.onGreen, fontSize: 13.5, fontWeight: '700' },
});
