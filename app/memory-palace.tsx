import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useProfile } from '@/hooks/useProfile';
import { trackEvent } from '@/hooks/useAnalytics';

export default function MemoryPalaceScreen() {
  const { profile } = useProfile();
  // Example: Replace with real conversation/timeline data
  const [moments] = useState([
    { date: '2025-07-01', type: 'first-message', text: 'You said hello to ALTER-U.' },
    { date: '2025-07-10', type: 'support', text: 'ALTER-U helped you through a tough day.' },
    { date: '2025-07-20', type: 'joke', text: 'Shared your first inside joke.' },
  ]);

  useEffect(() => {
    trackEvent('memory_palace_viewed', { date: new Date().toISOString() });
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Memory Palace</Text>
      <Text style={styles.subtitle}>Relationship Timeline & Significant Moments</Text>
      <View style={styles.timeline}>
        {moments.map((m, idx) => (
          <View key={idx} style={styles.momentBox}>
            <Text style={styles.momentDate}>{m.date}</Text>
            <Text style={styles.momentType}>{m.type.replace('-', ' ').toUpperCase()}</Text>
            <Text style={styles.momentText}>{m.text}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181A20',
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#8F00FF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#E0E0FF',
    marginBottom: 18,
    textAlign: 'center',
  },
  timeline: {
    marginTop: 12,
  },
  momentBox: {
    backgroundColor: '#23243A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
  },
  momentDate: {
    color: '#FFD700',
    fontSize: 13,
    marginBottom: 2,
  },
  momentType: {
    color: '#8F00FF',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 4,
  },
  momentText: {
    color: '#E0E0FF',
    fontSize: 15,
  },
});
