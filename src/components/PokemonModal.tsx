import React from "react";
import { StyleSheet, View, Image, ScrollView, Dimensions } from 'react-native';
import { Modal, Portal, Text, Button, Chip } from 'react-native-paper';
import { useUI } from '../context/UIContext';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_SIZE = SCREEN_WIDTH * 0.5; // La imagen ocupa 50% del ancho

const TYPE_COLORS: Record<string, string> = {
    fire: '#F08030',
    water: '#6890F0',
    grass: '#78C850',
    electric: '#F8D030',
    psychic: '#F85888',
    ice: '#98D8D8',
    dragon: '#7038F8',
    dark: '#705848',
    fairy: '#EE99AC',
    normal: '#A8A878',
    fighting: '#C03028',
    flying: '#A890F0',
    poison: '#A040A0',
    ground: '#E0C068',
    rock: '#B8A038',
    bug: '#A8B820',
    ghost: '#705898',
    steel: '#B8B8D0',
  };


const formatName = (name: string): string => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };
  
  const PokemonModal: React.FC = () => {
    const { selectedPokemon, isModalVisible, closeModal } = useUI();
  
    // Si no hay Pokémon seleccionado, no renderiza nada
    // Esto evita errores al acceder a propiedades de null
    if (!selectedPokemon) return null;
  
    // Intentamos usar el artwork oficial (imagen grande y de calidad)
    // Si no existe, caemos al sprite default (más pequeño)
    const artworkUrl =
      selectedPokemon.sprites.other?.['official-artwork']?.front_default ||
      selectedPokemon.sprites.front_default;
  
    const primaryType = selectedPokemon.types[0]?.type.name || 'normal';
    const bgColor = TYPE_COLORS[primaryType] || '#A8A878';
  
    return (
      // Portal renderiza el modal FUERA del árbol de componentes normal
      // Esto es de React Native Paper — asegura que el modal esté
      // por encima de todo visualmente, sin importar dónde lo pongas en el código
      <Portal>
        <Modal
          testID="pokemon-modal"
          visible={isModalVisible}
          onDismiss={closeModal}
          contentContainerStyle={styles.container}
        >
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            {/* Header con color del tipo y la imagen grande */}
            <View style={[styles.header, { backgroundColor: bgColor }]}>
              <Text style={styles.id}>
                #{String(selectedPokemon.id).padStart(3, '0')}
              </Text>
              <Text style={styles.name}>
                {formatName(selectedPokemon.name)}
              </Text>
              {artworkUrl && (
                <Image
                  testID="modal-pokemon-image"
                  source={{ uri: artworkUrl }}
                  style={styles.image}
                  resizeMode="contain"
                />
              )}
            </View>
  
            {/* Body con detalles */}
            <View style={styles.body}>
              <Text style={styles.sectionTitle}>Tipos</Text>
              <View style={styles.typesRow}>
                {selectedPokemon.types.map((t) => (
                  // Chip de Paper — componente Material Design para tags/badges
                  <Chip
                    key={t.type.name}
                    style={[
                      styles.typeChip,
                      { backgroundColor: TYPE_COLORS[t.type.name] || '#A8A878' },
                    ]}
                    textStyle={styles.typeChipText}
                  >
                    {formatName(t.type.name)}
                  </Chip>
                ))}
              </View>
  
              <Text style={styles.sectionTitle}>Detalles</Text>
              <View style={styles.detailsRow}>
                <View style={styles.detailItem}>
                  {/* weight viene en hectogramos, dividimos entre 10 para kg */}
                  <Text style={styles.detailValue}>
                    {(selectedPokemon.weight / 10).toFixed(1)} kg
                  </Text>
                  <Text style={styles.detailLabel}>Peso</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.detailItem}>
                  {/* height viene en decímetros, dividimos entre 10 para metros */}
                  <Text style={styles.detailValue}>
                    {(selectedPokemon.height / 10).toFixed(1)} m
                  </Text>
                  <Text style={styles.detailLabel}>Altura</Text>
                </View>
              </View>
  
              <Button
                testID="modal-close-button"
                mode="contained"
                onPress={closeModal}
                style={styles.closeButton}
                buttonColor={bgColor}
              >
                Cerrar
              </Button>
            </View>
          </ScrollView>
        </Modal>
      </Portal>
    );
  };
  
  const styles = StyleSheet.create({
    container: {
      backgroundColor: '#FFFFFF',
      marginHorizontal: 24,
      borderRadius: 24,
      overflow: 'hidden',
      maxHeight: '85%',    // No ocupa toda la pantalla — se ve como modal real
    },
    header: {
      alignItems: 'center',
      paddingTop: 24,
      paddingBottom: 16,
      borderBottomLeftRadius: 32,
      borderBottomRightRadius: 32,
    },
    id: {
      fontSize: 14,
      fontWeight: '700',
      color: 'rgba(255,255,255,0.7)',
    },
    name: {
      fontSize: 28,
      fontWeight: '700',
      color: '#FFFFFF',
      marginTop: 4,
    },
    image: {
      width: IMAGE_SIZE,
      height: IMAGE_SIZE,
      marginTop: 8,
    },
    body: {
      padding: 24,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#333',
      marginBottom: 12,
      marginTop: 8,
    },
    typesRow: {
      flexDirection: 'row',
      gap: 8,
      marginBottom: 16,
    },
    typeChip: {
      borderRadius: 20,
    },
    typeChipText: {
      color: '#FFFFFF',
      fontWeight: '600',
      fontSize: 14,
    },
    detailsRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#F5F5F5',
      borderRadius: 16,
      paddingVertical: 20,
      marginBottom: 24,
    },
    detailItem: {
      flex: 1,
      alignItems: 'center',
    },
    detailValue: {
      fontSize: 20,
      fontWeight: '700',
      color: '#333',
    },
    detailLabel: {
      fontSize: 14,
      color: '#999',
      marginTop: 4,
    },
    divider: {
      width: 1,
      height: 40,
      backgroundColor: '#DDD',
    },
    closeButton: {
      borderRadius: 12,
      paddingVertical: 4,
    },
  });
  
  export default PokemonModal;