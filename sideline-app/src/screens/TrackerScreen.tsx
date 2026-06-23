import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, spacing } from '../theme';
import { trackerSummary, trackedBets, type TrackedBet } from '../data';
import Sparkline from '../components/Sparkline';

const statusColor = (s: TrackedBet['status']) =>
  s === 'pending' ? colors.amber : s === 'won' ? colors.green : colors.red;

const statusLabel = (s: TrackedBet['status']) =>
  s === 'pending' ? 'PENDING' : s === 'won' ? 'WON' : 'LOST';

export default function TrackerScreen() {
  const [tab, setTab] = useState<'pending' | 'settled'>('pending');

  const pending = trackedBets.filter((b) => b.status === 'pending');
  const settled = trackedBets.filter((b) => b.status !== 'pending');
  const rows = tab === 'pending' ? pending : settled;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>My Bets</Text>
          <Text style={styles.subtitle}>June · {trackerSummary.betsPlaced} bets placed</Text>
        </View>
        <View style={styles.monthPill}>
          <Text style={styles.monthText}>This month ▾</Text>
        </View>
      </View>

      <LinearGradient colors={[colors.cardHi, colors.card] as const} style={styles.hero}>
        <View style={styles.heroTopRow}>
          <Text style={styles.heroLabel}>Profit this month</Text>
          <View style={styles.roiPill}>
            <View style={styles.roiDot} />
            <Text style={styles.roiText}>{trackerSummary.roi}</Text>
          </View>
        </View>
        <Text style={styles.profit}>{trackerSummary.profit}</Text>

        <View style={styles.heroBottom}>
          <Sparkline data={trackerSummary.trend} />
          <View style={styles.heroStats}>
            <View>
              <Text style={styles.statLabel}>Wagered</Text>
              <Text style={styles.statValue}>{trackerSummary.wagered}</Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Avg edge</Text>
              <Text style={[styles.statValue, { color: colors.green }]}>
                {trackerSummary.avgEdge}
              </Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.toggle}>
        <Pressable style={styles.toggleBtn} onPress={() => setTab('pending')}>
          {tab === 'pending' ? (
            <LinearGradient colors={['#33F08A', colors.greenDk] as const} style={styles.toggleActive}>
              <Text style={styles.toggleActiveText}>Pending ({pending.length})</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.toggleText}>Pending ({pending.length})</Text>
          )}
        </Pressable>
        <Pressable style={styles.toggleBtn} onPress={() => setTab('settled')}>
          {tab === 'settled' ? (
            <LinearGradient colors={['#33F08A', colors.greenDk] as const} style={styles.toggleActive}>
              <Text style={styles.toggleActiveText}>Settled</Text>
            </LinearGradient>
          ) : (
            <Text style={styles.toggleText}>Settled</Text>
          )}
        </Pressable>
      </View>

      {rows.map((b) => {
        const sc = statusColor(b.status);
        const resultColor = b.status === 'lost' ? colors.red : colors.green;
        const resultLabel = b.status === 'pending' ? 'To win ' : 'Return ';
        return (
          <LinearGradient key={b.id} colors={[colors.cardHi, colors.card] as const} style={styles.row}>
            <View style={styles.rowTop}>
              <View style={styles.statusWrap}>
                <View style={[styles.statusDot, { backgroundColor: sc }]} />
                <Text style={[styles.statusText, { color: sc }]}>{statusLabel(b.status)}</Text>
              </View>
              <Text style={styles.rowWhen}>{b.when}</Text>
            </View>

            <Text style={styles.rowBet}>{b.bet}</Text>
            <Text style={styles.rowGame}>{b.game}</Text>

            <View style={styles.rowDivider} />

            <View style={styles.rowBottom}>
              <Text style={styles.rowBook}>{b.book}  {b.odds}</Text>
              <View style={styles.rowSpacer} />
              <Text style={styles.rowStake}>Stake {b.stake}</Text>
              <Text style={[styles.rowResult, { color: resultColor }]}>
                {resultLabel}{b.result}
              </Text>
            </View>
          </LinearGradient>
        );
      })}

      <View style={{ height: spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingTop: spacing.sm },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: { color: colors.text, fontSize: 25, fontWeight: '700' },
  subtitle: { color: colors.sub, fontSize: 12.5, marginTop: 3 },
  monthPill: {
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    borderRadius: radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  monthText: { color: colors.sub, fontSize: 10.5 },

  hero: {
    marginTop: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg + 2,
  },
  heroTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heroLabel: { color: colors.sub, fontSize: 12.5 },
  roiPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.greenDeep,
    borderWidth: 1,
    borderColor: colors.greenDk,
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  roiDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green },
  roiText: { color: colors.green, fontSize: 11, fontWeight: '700' },
  profit: { color: colors.green, fontSize: 33, fontWeight: '700', marginTop: 8 },
  heroBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  heroStats: { flexDirection: 'row', gap: 22 },
  statLabel: { color: colors.muted, fontSize: 10 },
  statValue: { color: colors.text, fontSize: 14, fontWeight: '700', marginTop: 2 },

  toggle: {
    flexDirection: 'row',
    backgroundColor: colors.chip,
    borderWidth: 1,
    borderColor: colors.chipBorder,
    borderRadius: radius.pill,
    padding: 3,
    marginTop: spacing.xl,
  },
  toggleBtn: { flex: 1 },
  toggleActive: {
    borderRadius: radius.pill,
    paddingVertical: 8,
    alignItems: 'center',
  },
  toggleActiveText: { color: colors.onGreen, fontSize: 13, fontWeight: '700' },
  toggleText: {
    textAlign: 'center',
    paddingVertical: 8,
    color: colors.sub,
    fontSize: 13,
  },

  row: {
    marginTop: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  rowTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  statusWrap: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  statusDot: { width: 8, height: 8, borderRadius: 4 },
  statusText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  rowWhen: { color: colors.muted, fontSize: 10.5 },
  rowBet: { color: colors.text, fontSize: 14.5, fontWeight: '700', marginTop: 12 },
  rowGame: { color: colors.sub, fontSize: 11.5, marginTop: 4 },
  rowDivider: { height: 1, backgroundColor: colors.border, opacity: 0.7, marginVertical: 11 },
  rowBottom: { flexDirection: 'row', alignItems: 'center' },
  rowBook: { color: colors.sub, fontSize: 11.5 },
  rowSpacer: { flex: 1 },
  rowStake: { color: colors.muted, fontSize: 11, marginRight: 12 },
  rowResult: { fontSize: 12, fontWeight: '700' },
});
