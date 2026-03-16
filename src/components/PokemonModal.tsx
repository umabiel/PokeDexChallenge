import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Image, ScrollView, Dimensions } from 'react-native';
import { Modal, Portal, Text, IconButton } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useQuery } from '@tanstack/react-query';
import { useUI } from '../context/UIContext';
import { getTypeColor, formatName } from '../utils/pokemon';
import { getPokemonSpecies } from '../api/pokemonApi';
import StatBar from './StatBar';
import TabBar from './TabBar';
import EvolutionTab from './EvolutionTab';
import MovesTab from './MovesTab';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IMAGE_SIZE = SCREEN_WIDTH * 0.48;
const IMAGE_OVERLAP = IMAGE_SIZE * 0.3;

const PokemonModal: React.FC = () => {
  const { selectedPokemon, isModalVisible, openModal, closeModal } = useUI();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<string>('about');

  const speciesQuery = useQuery({
    queryKey: ['pokemonSpecies', selectedPokemon?.id],
    queryFn: () => getPokemonSpecies(selectedPokemon!.id),
    enabled: !!selectedPokemon,
    staleTime: 1000 * 60 * 10,
  });

  useEffect(() => {
    setActiveTab('about');
  }, [selectedPokemon]);

  if (!selectedPokemon) return null;

  const artworkUrl =
    selectedPokemon.sprites.other?.['official-artwork']?.front_default ||
    selectedPokemon.sprites.front_default;

  const primaryType = selectedPokemon.types[0]?.type.name || 'normal';
  const bgColor = getTypeColor(primaryType);

  // Species data
  const species = speciesQuery.data;
  const genus =
    species?.genera
      ?.find((g) => g.language.name === 'en')
      ?.genus?.replace(' Pokémon', '') ?? '—';
  const genderRate = species?.gender_rate ?? -1;
  const femalePercent = genderRate >= 0 ? (genderRate / 8) * 100 : null;
  const malePercent = femalePercent !== null ? 100 - femalePercent : null;
  const eggGroups =
    species?.egg_groups?.map((g) => formatName(g.name)).join(', ') ?? '—';
  const hatchCounter = species?.hatch_counter;

  // Abilities
  const abilityNames = selectedPokemon.abilities
    ? selectedPokemon.abilities
        .filter((a) => !a.is_hidden)
        .map((a) => formatName(a.ability.name.replace(/-/g, ' ')))
        .join(', ')
    : '—';

  return (
    <Portal>
      <Modal
        testID="pokemon-modal"
        visible={isModalVisible}
        onDismiss={closeModal}
        dismissable
        contentContainerStyle={styles.fullScreen}
      >
        <View style={[styles.container, { backgroundColor: bgColor }]}>
          {/* Pokeball watermark */}
          <View style={styles.pokeballWatermark}>
            <View style={styles.pokeballOuter}>
              <View style={styles.pokeballInner} />
            </View>
          </View>

          {/* Header */}
          <View style={[styles.header, { paddingTop: insets.top + 4 }]}>
            <View style={styles.topRow}>
              <IconButton
                testID="modal-close-button"
                icon="arrow-left"
                iconColor="#FFFFFF"
                size={24}
                style={styles.backButton}
                onPress={closeModal}
              />
            </View>

            <View style={styles.nameRow}>
              <Text style={styles.name}>
                {formatName(selectedPokemon.name)}
              </Text>
              <Text style={styles.id}>
                #{String(selectedPokemon.id).padStart(3, '0')}
              </Text>
            </View>

            <View style={styles.typesRow}>
              {selectedPokemon.types.map((t) => (
                <View key={t.type.name} style={styles.typeBadge}>
                  <Text style={styles.typeText}>
                    {formatName(t.type.name)}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Pokemon artwork — overlaps into the white card */}
          <View style={styles.imageContainer}>
            {artworkUrl && (
              <Image
                testID="modal-pokemon-image"
                source={{ uri: artworkUrl }}
                style={styles.image}
                resizeMode="contain"
              />
            )}
          </View>

          {/* White content card */}
          <View style={[styles.contentCard, { paddingBottom: insets.bottom }]}>
            <View style={styles.imageSpacer} />

            <TabBar
              tabs={[
                { value: 'about', label: 'About' },
                { value: 'stats', label: 'Base Stats' },
                { value: 'evolution', label: 'Evolution' },
                { value: 'moves', label: 'Moves' },
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              accentColor={bgColor}
            />

            <ScrollView
              bounces={false}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {activeTab === 'about' && (
                <View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Species</Text>
                    <Text style={styles.infoValue}>{genus}</Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Height</Text>
                    <Text style={styles.infoValue}>
                      {(selectedPokemon.height / 10).toFixed(1)} m
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Weight</Text>
                    <Text style={styles.infoValue}>
                      {(selectedPokemon.weight / 10).toFixed(1)} kg
                    </Text>
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Abilities</Text>
                    <Text style={styles.infoValue}>{abilityNames}</Text>
                  </View>

                  <Text style={styles.sectionTitle}>Breeding</Text>

                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Gender</Text>
                    {malePercent !== null ? (
                      <View style={styles.genderRow}>
                        <Text style={styles.genderMale}>
                          ♂ {malePercent.toFixed(1)}%
                        </Text>
                        <Text style={styles.genderFemale}>
                          ♀ {femalePercent!.toFixed(1)}%
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.infoValue}>—</Text>
                    )}
                  </View>
                  <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Egg Groups</Text>
                    <Text style={styles.infoValue}>{eggGroups}</Text>
                  </View>
                  {hatchCounter !== undefined && (
                    <View style={styles.infoRow}>
                      <Text style={styles.infoLabel}>Egg Cycles</Text>
                      <Text style={styles.infoValue}>{hatchCounter}</Text>
                    </View>
                  )}
                </View>
              )}

              {activeTab === 'stats' && (
                <View style={styles.statsSection}>
                  {selectedPokemon.stats.map((stat) => (
                    <StatBar
                      key={stat.stat.name}
                      label={stat.stat.name}
                      value={stat.base_stat}
                      color={bgColor}
                    />
                  ))}
                </View>
              )}

              {activeTab === 'evolution' && (
                <EvolutionTab
                  pokemonId={selectedPokemon.id}
                  accentColor={bgColor}
                  onStagePokemonLoaded={openModal}
                />
              )}

              {activeTab === 'moves' && (
                <MovesTab
                  moves={selectedPokemon.moves}
                  accentColor={bgColor}
                />
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    margin: 0,
    padding: 0,
  },
  container: {
    flex: 1,
  },
  pokeballWatermark: {
    position: 'absolute',
    right: -20,
    top: '22%',
    opacity: 0.15,
  },
  pokeballOuter: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 10,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pokeballInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 8,
    borderColor: '#FFFFFF',
  },
  header: {
    paddingHorizontal: 20,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginLeft: -8,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginLeft: 4,
    marginTop: 4,
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  id: {
    fontSize: 14,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.7)',
  },
  typesRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
    marginLeft: 4,
  },
  typeBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 16,
  },
  typeText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  imageContainer: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: -IMAGE_OVERLAP,
    zIndex: 10,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
  },
  imageSpacer: {
    height: IMAGE_OVERLAP,
  },
  contentCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  infoLabel: {
    width: 100,
    fontSize: 14,
    color: '#999',
    fontWeight: '500',
  },
  infoValue: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  genderRow: {
    flex: 1,
    flexDirection: 'row',
  },
  genderMale: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6890F0',
  },
  genderFemale: {
    fontSize: 14,
    fontWeight: '600',
    color: '#EE99AC',
    marginLeft: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginTop: 20,
    marginBottom: 8,
  },
  statsSection: {
    paddingBottom: 24,
  },
});

export default PokemonModal;
