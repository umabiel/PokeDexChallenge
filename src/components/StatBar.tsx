import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

interface StatBarProps {
  label: string;
  value: number;
  maxValue?: number;
  color: string;
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'Attack',
  defense: 'Defense',
  'special-attack': 'Sp. Atk',
  'special-defense': 'Sp. Def',
  speed: 'Speed',
};

const StatBar: React.FC<StatBarProps> = ({ label, value, maxValue = 255, color }) => {
  const displayLabel = STAT_LABELS[label] || label;
  const percentage = Math.min((value / maxValue) * 100, 100);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{displayLabel}</Text>
      <Text style={styles.value}>{value}</Text>
      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${percentage}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    width: 65,
    fontSize: 13,
    color: '#999',
    fontWeight: '500',
  },
  value: {
    width: 35,
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    textAlign: 'right',
    marginRight: 10,
  },
  barBackground: {
    flex: 1,
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: 6,
    borderRadius: 4,
  },
});

export default StatBar;
