import React from 'react';
import { StyleSheet, Image, View} from 'react-native'
import {Card, Text, TouchableRipple} from 'react-native-paper'
import {PokemonDetail} from '../types/pokemon'

interface PokemonCardProps {
    pokemon: PokemonDetail;
    onPress: (pokemon: PokemonDetail) => void;
}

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


const getTypeColor = (typeName: string): string => {
    return TYPE_COLORS[typeName] || '#A8A878';
  };
  
  // Capitaliza la primera letra: "bulbasaur" → "Bulbasaur"
  const formatName = (name: string): string => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };
  
  const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onPress }) => {
    // El tipo primario determina el color de fondo de la card
    const primaryType = pokemon.types[0]?.type.name || 'normal';
    const backgroundColor = getTypeColor(primaryType);
    const spriteUrl = pokemon.sprites.front_default;
  
    return (
      // TouchableRipple de Paper — da el efecto Material Design al tocar
      // testID es crucial: lo usamos en los tests para encontrar este elemento
      <TouchableRipple
        testID={`pokemon-card-${pokemon.id}`}
        onPress={() => onPress(pokemon)}
        style={styles.touchable}
        borderless
      >
        <Card style={[styles.card, { backgroundColor }]}>
          <View style={styles.content}>
            <View style={styles.info}>
              {/* Número con padding: 1 → "#001" */}
              <Text style={styles.id}>
                #{String(pokemon.id).padStart(3, '0')}
              </Text>
              <Text style={styles.name}>{formatName(pokemon.name)}</Text>
              {/* Badges de tipos */}
              <View style={styles.typesRow}>
                {pokemon.types.map((t) => (
                  <View key={t.type.name} style={styles.typeBadge}>
                    <Text style={styles.typeText}>
                      {formatName(t.type.name)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
            {/* Imagen del sprite — el ?. protege por si front_default es null */}
            {spriteUrl && (
              <Image
                testID={`pokemon-image-${pokemon.id}`}
                source={{ uri: spriteUrl }}
                style={styles.sprite}
                resizeMode="contain"
              />
            )}
          </View>
        </Card>
      </TouchableRipple>
    );
  };
  
  // StyleSheet.create valida los estilos en tiempo de compilación
  // y los convierte en IDs numéricos internamente — más eficiente
  // que objetos inline que se recrean en cada render
  const styles = StyleSheet.create({
    touchable: {
      marginHorizontal: 16,
      marginVertical: 6,
      borderRadius: 16,
    },
    card: {
      borderRadius: 16,
      elevation: 4,       // sombra en Android
      overflow: 'hidden',
    },
    content: {
      flexDirection: 'row',       // horizontal: info a la izquierda, imagen a la derecha
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      minHeight: 120,
    },
    info: {
      flex: 1,            // toma todo el espacio disponible menos el de la imagen
      marginRight: 8,
    },
    id: {
      fontSize: 12,
      fontWeight: '700',
      color: 'rgba(255,255,255,0.7)',
      marginBottom: 2,
    },
    name: {
      fontSize: 20,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    typesRow: {
      flexDirection: 'row',
      gap: 6,
    },
    typeBadge: {
      backgroundColor: 'rgba(255,255,255,0.25)',
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 12,
    },
    typeText: {
      fontSize: 12,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    sprite: {
      width: 90,
      height: 90,
    },
  });
  
  // React.memo evita re-renders innecesarios
  export default React.memo(PokemonCard);