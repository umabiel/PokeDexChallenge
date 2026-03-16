import React, { useEffect, useRef } from 'react';
import { StyleSheet, View, Animated } from 'react-native';

const SkeletonCard: React.FC = () => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return (
    <Animated.View style={[styles.card, { opacity }]}>
      <View style={styles.imagePlaceholder} />
      <View style={styles.namePlaceholder} />
      <View style={styles.badgeRow}>
        <View style={styles.badgePlaceholder} />
        <View style={styles.badgePlaceholderSmall} />
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 16,
    padding: 12,
    minHeight: 140,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#D0D0D0',
    marginBottom: 10,
  },
  namePlaceholder: {
    width: 80,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D0D0D0',
    marginBottom: 8,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 4,
  },
  badgePlaceholder: {
    width: 50,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D0D0D0',
  },
  badgePlaceholderSmall: {
    width: 40,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#D0D0D0',
  },
});

export default React.memo(SkeletonCard);
