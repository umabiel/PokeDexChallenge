import React from 'react';
import { StyleSheet } from 'react-native';
import { FAB } from 'react-native-paper';
import { usePokemonList } from '../hooks/usePokemonList';

const ReloadFAB: React.FC = () => {
  const { refetch, isFetching } = usePokemonList();

  return (
    <FAB
      testID="reload-fab"
      icon="refresh"
      style={styles.fab}
      color="#FFFFFF"
      loading={isFetching}
      onPress={() => refetch()}
    />
  );
};

const styles = StyleSheet.create({
  fab: {
    backgroundColor: '#E53935',
    borderRadius: 16,
  },
});

export default React.memo(ReloadFAB);
