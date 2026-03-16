import React, { useCallback } from 'react';
import { FlatList, StyleSheet, View, ListRenderItem } from 'react-native';
import { ActivityIndicator, Text, Button } from 'react-native-paper';
import { PokemonDetail } from '../types/pokemon';
import { useUI } from '../context/UIContext';
import { usePokemonList } from '../hooks/usePokemonList';
import { useFilteredPokemon } from '../hooks/useFilteredPokemon';
import PokemonCard from './PokemonCard';
import SkeletonGrid from './SkeletonGrid';

const PokemonList: React.FC = () => {
  const { data, isLoading, isError, error, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = usePokemonList();

  const filteredPokemon = useFilteredPokemon(data);

  const { openModal, searchPokemon } = useUI();

  const handlePress = useCallback(
    (pokemon: PokemonDetail) => {
      openModal(pokemon);
    },
    [openModal]
  );

  const renderItem: ListRenderItem<PokemonDetail> = useCallback(
    ({ item }) => <PokemonCard pokemon={item} onPress={handlePress} />,
    [handlePress]
  );

  const keyExtractor = useCallback(
    (item: PokemonDetail) => String(item.id),
    []
  );

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage && !searchPokemon.trim()) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, searchPokemon, fetchNextPage]);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#E53935" />
      </View>
    );
  }, [isFetchingNextPage]);

  if (isLoading) {
    return (
      <View testID="loading-indicator">
        <SkeletonGrid />
      </View>
    );
  }

  if (isError) {
    return (
      <View testID="error-container" style={styles.center}>
        <Text style={styles.errorText}>
          {error?.message || 'Error al cargar los Pokemon'}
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

  if (filteredPokemon.length === 0 && searchPokemon.trim()) {
    return (
      <View testID="empty-search" style={styles.center}>
        <Text style={styles.emptyText}>
          No se encontraron Pokemon con "{searchPokemon}"
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      testID="pokemon-list"
      data={filteredPokemon}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      numColumns={2}
      key="grid-2"
      columnWrapperStyle={styles.columnWrapper}
      maxToRenderPerBatch={10}
      windowSize={5}
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.5}
      ListFooterComponent={renderFooter}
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
    paddingBottom: 140,
  },
  columnWrapper: {
    paddingHorizontal: 10,
  },
  footer: {
    paddingVertical: 20,
    alignItems: 'center',
  },
});

export default PokemonList;
