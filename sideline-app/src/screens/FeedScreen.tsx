import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme';
import { evBets, type EvBet } from '../data';
import BetCard from '../components/BetCard';
import FilterChips from '../components/FilterChips';

// The main +EV feed: header, filters, summary, then the list of bets.
export default function FeedScreen() {
  const handleBet = (bet: EvBet) => {
    // Hook your sportsbook deep-link / handoff here.
    console.log('Bet now:', bet.id, bet.bet);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={evBets}
        keyExtractor={(b) => b.id}
        renderItem={({ item }) => <BetCard bet={item} onPressBet={handleBet} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View style={styles.titleRow}>
                <View style={styles.dot} />
                <Text style={styles.brand}>Sideline</Text>
              </View>
              <View style={styles.livePill}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>Live · updated 8s</Text>
              </View>
            </View>
            <Text style={styles.subtitle}>Tonight's smart bets</Text>

            <View style={styles.chipsWrap}>
              <FilterChips />
            </View>

            <View style={styles.summaryRow}>
              <Text style={styles.summaryText}>
                {evBets.length} bets have an edge right now
              </Text>
              <Text style={styles.sortText}>Best edge first ▾</Text>
            </View>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green },
  brand: { color: colors.text, fontSize: 25, fontWeight: '700' },
  subtitle: { color: colors.sub, fontSize: 12.5, marginTop: 4 },
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: colors.green },
  liveText: { color: colors.sub, fontSize: 9.6 },
  chipsWrap: { marginHorizontal: -spacing.xl, marginTop: spacing.lg },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  summaryText: { color: colors.text, fontSize: 13, fontWeight: '700' },
  sortText: { color: colors.sub, fontSize: 11.5 },
});
