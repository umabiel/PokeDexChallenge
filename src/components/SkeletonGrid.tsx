import React from 'react';
import { StyleSheet, View } from 'react-native';
import SkeletonCard from './SkeletonCard';

const SkeletonGrid: React.FC = () => {
  return (
    <View style={styles.grid}>
      {Array.from({ length: 6 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    paddingTop: 8,
  },
});

export default SkeletonGrid;
