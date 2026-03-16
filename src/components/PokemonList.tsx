import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View, ListRenderItem } from 'react-native';
import { ActivityIndicator, Text, Button } from 'react-native-paper';
import { PokemonDetail } from '../types/pokemon';
import { useUI } from '../context/UIContext';
import { usePokemonList } from '../hooks/usePokemonList';
import { useFilteredPokemon } from '../hooks/useFilteredPokemon';
import PokemonCard from './PokemonCard';

// Altura estimada de cada card — se usa en getItemLayout para optimizar
// Es la minHeight de la card (120) + marginVertical arriba y abajo (6+6)
const ITEM_HEIGHT = 132;

const PokemonList: React.FC = () => {
  // Server state: datos, loading, error
  const { data, isLoading, isError, error, refetch } = usePokemonList();

  // Datos filtrados según el searchTerm del Context
  const filteredPokemon = useFilteredPokemon(data);

  // Client state: para saber qué busca el usuario (mensaje de vacío)
  const { openModal, searchPokemon } = useUI();

  // useCallback porque esta función se pasa como prop a PokemonCard
  // Sin memo, cada render crearía una función nueva → todas las cards se re-renderizan
  const handlePress = useCallback(
    (pokemon: PokemonDetail) => {
      openModal(pokemon);
    },
    [openModal]
  );

  // renderItem tipado con ListRenderItem — React Native te lo pide para FlatList
  const renderItem: ListRenderItem<PokemonDetail> = useCallback(
    ({ item }) => <PokemonCard pokemon={item} onPress={handlePress} />,
    [handlePress]
  );

  // keyExtractor le dice a FlatList cómo identificar cada item de forma única
  // Sin esto, usa el índice del array, que causa bugs al reordenar o filtrar
  const keyExtractor = useCallback(
    (item: PokemonDetail) => String(item.id),
    []
  );

  // getItemLayout le dice a FlatList la altura exacta de cada item
  // Sin esto, FlatList tiene que MEDIR cada card antes de renderizarla
  // Con esto, sabe las posiciones de antemano → scroll más fluido
  const getItemLayout = useCallback(
    (_data: unknown, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  // --- TRES ESTADOS VISUALES ---

  // Estado 1: Cargando (primera vez, no hay datos aún)
  if (isLoading) {
    return (
      <View testID="loading-indicator" style={styles.center}>
        <ActivityIndicator size="large" color="#E53935" />
        <Text style={styles.loadingText}>Cargando Pokémon...</Text>
      </View>
    );
  }

  // Estado 2: Error (API falló después de los retries)
  if (isError) {
    return (
      <View testID="error-container" style={styles.center}>
        <Text style={styles.errorText}>
          {error?.message || 'Error al cargar los Pokémon'}
        </Text>
        <Button
          testID="retry-button"
          mode="contained"
          onPress={() => refetch()}
          style={styles.retryButton}
          buttonColor="#E53935"
        >
          Reintentar
        </Button>
      </View>
    );
  }

  // Estado 3: Búsqueda sin resultados
  if (filteredPokemon.length === 0 && searchPokemon.trim()) {
    return (
      <View testID="empty-search" style={styles.center}>
        <Text style={styles.emptyText}>
          No se encontraron Pokémon con "{searchPokemon}"
        </Text>
      </View>
    );
  }

  // Estado 4: Datos listos — la lista
  return (
    <FlatList
      testID="pokemon-list"
      data={filteredPokemon}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      getItemLayout={getItemLayout}
      maxToRenderPerBatch={10}  // Renderiza 10 items por "lote" en scroll
      windowSize={5}            // Mantiene 5 pantallas de items en memoria
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
  },
  errorText: {
    fontSize: 16,
    color: '#E53935',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    borderRadius: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  listContent: {
    paddingBottom: 80, // Espacio para que el FAB no tape la última card
  },
});

export default PokemonList;