import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import SearchBar from '../components/SearchBar';
import PokemonList from '../components/PokemonList';
import PokemonModal from '../components/PokemonModal';
import ReloadFAB from '../components/ReloadFAB';

const HomeScreen: React.FC = () => {
  return (
    // SafeAreaView evita que el contenido se meta detrás del notch,
    // la barra de estado, o la barra de navegación
    // edges={['top']} solo protege arriba — abajo dejamos que el FAB llegue al borde
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />

      {/* Header estático */}
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex</Text>
        <Text style={styles.subtitle}>Busca y explora tus Pokémon favoritos</Text>
      </View>

      {/* Buscador con debounce */}
      <SearchBar />

      {/* Lista — maneja sus propios estados de loading/error/data */}
      <PokemonList />

      {/* Modal — se muestra solo cuando isModalVisible es true en el Context */}
      <PokemonModal />

      {/* FAB flotante — position absolute, no afecta el layout */}
      <ReloadFAB />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,              // Ocupa toda la pantalla
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
});

export default HomeScreen;