import React from 'react';
import { StyleSheet, Image, View } from 'react-native';
import { Card, Text, TouchableRipple } from 'react-native-paper';
import { PokemonDetail } from '../types/pokemon';
import { getTypeColor, formatName } from '../utils/pokemon';

interface PokemonCardProps {
  pokemon: PokemonDetail;
  onPress: (pokemon: PokemonDetail) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, onPress }) => {
  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const backgroundColor = getTypeColor(primaryType);
  const spriteUrl = pokemon.sprites.front_default;

  return (
    <TouchableRipple
      testID={`pokemon-card-${pokemon.id}`}
      onPress={() => onPress(pokemon)}
      style={styles.touchable}
      borderless
    >
      <Card style={[styles.card, { backgroundColor }]}>
        {/* Pokeball watermark */}
        <View style={styles.pokeballWatermark}>
          <View style={styles.pokeballOuter}>
            <View style={styles.pokeballInner} />
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.info}>
            <Text style={styles.name} numberOfLines={1}>
              {formatName(pokemon.name)}
            </Text>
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

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
    margin: 6,
    borderRadius: 16,
  },
  card: {
    borderRadius: 16,
    elevation: 4,
    overflow: 'hidden',
  },
  pokeballWatermark: {
    position: 'absolute',
    right: -20,
    bottom: -20,
    opacity: 0.15,
  },
  pokeballOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pokeballInner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingLeft: 12,
    paddingRight: 4,
    minHeight: 120,
  },
  info: {
    flex: 1,
    justifyContent: 'flex-start',
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  typesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
  },
  typeBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sprite: {
    width: 100,
    height: 100,
  },
});

export default React.memo(PokemonCard);
