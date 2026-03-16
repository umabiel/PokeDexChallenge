import React from 'react';
import { StyleSheet } from 'react-native';
import { FAB } from 'react-native-paper';
import { usePokemonList } from '../hooks/usePokemonList';

const ReloadFAB: React.FC = () => {
  // refetch: fuerza un nuevo API call ignorando el cache
  // isFetching: true mientras el request está en vuelo
  const { refetch, isFetching } = usePokemonList();

  return (
    <FAB
      testID="reload-fab"
      icon="refresh"
      style={styles.fab}
      color="#FFFFFF"
      // loading muestra un spinner en vez del ícono mientras carga
      loading={isFetching}
      onPress={() => refetch()}
    />
  );
};

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',  // Flota sobre todo el contenido
    right: 20,
    bottom: 24,
    backgroundColor: '#E53935',
    borderRadius: 16,
  },
});

export default React.memo(ReloadFAB);