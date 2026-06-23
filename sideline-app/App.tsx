import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { colors } from './src/theme';
import BottomTabs, { type TabKey } from './src/components/BottomTabs';
import FeedScreen from './src/screens/FeedScreen';
import TrackerScreen from './src/screens/TrackerScreen';
import PlaceholderScreen from './src/screens/PlaceholderScreen';

function Root() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<TabKey>('feed');

  return (
    <LinearGradient colors={[colors.bgTop, colors.bgBottom] as const} style={styles.fill}>
      <StatusBar style="light" />
      <View style={[styles.fill, { paddingTop: insets.top }]}>
        <View style={styles.fill}>
          {tab === 'feed' && <FeedScreen />}
          {tab === 'tracker' && <TrackerScreen />}
          {tab === 'explore' && <PlaceholderScreen title="Explore" icon="search" />}
          {tab === 'you' && <PlaceholderScreen title="You" icon="person" />}
        </View>
        <BottomTabs active={tab} onChange={setTab} bottomInset={insets.bottom} />
      </View>
    </LinearGradient>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <Root />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
});
