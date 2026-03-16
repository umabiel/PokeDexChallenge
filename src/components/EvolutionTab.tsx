import React, { useState } from 'react';
import { StyleSheet, View, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import { useEvolutionChain } from '../hooks/useEvolutionChain';
import { getPokemonDetail } from '../api/pokemonApi';
import { PokemonDetail } from '../types/pokemon';
import { formatName } from '../utils/pokemon';

interface EvolutionTabProps {
    pokemonId: number;
    accentColor: string;
    onStagePokemonLoaded: (pokemon: PokemonDetail) => void;
}

const formatTrigger = (
    trigger: string | null,
    minLevel: number | null,
    itemName: string | null,
): string => {
    if (minLevel) return `Level ${minLevel}`;
    if (itemName) return formatName(itemName.replace(/-/g, ' '));
    if (trigger === 'trade') return 'Trade';
    if (trigger) return formatName(trigger.replace(/-/g, ' '));
    return '';
};

const EvolutionTab: React.FC<EvolutionTabProps> = ({ pokemonId, accentColor, onStagePokemonLoaded }) => {
    const { stages, isLoading, isError } = useEvolutionChain(pokemonId);
    const [loadingId, setLoadingId] = useState<number | null>(null);

    const handleStagePress = async (stageId: number, stageName: string) => {
        if (stageId === pokemonId) return;
        setLoadingId(stageId);
        try {
            const detail = await getPokemonDetail(stageName);
            onStagePokemonLoaded(detail);
        } finally {
            setLoadingId(null);
        }
    };

    if (isLoading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color={accentColor} />
            </View>
        );
    }

    if (isError) {
        return (
            <View style={styles.centered}>
                <Text style={styles.message}>Failed to load evolution data.</Text>
            </View>
        );
    }

    if (stages.length <= 1) {
        return (
            <View style={styles.centered}>
                <Text style={styles.message}>This Pokemon does not evolve.</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {stages.map((stage, index) => (
                <React.Fragment key={stage.id}>
                    {index > 0 && (
                        <View style={styles.arrowContainer}>
                            <Text style={[styles.arrow, { color: accentColor }]}>↓</Text>
                            <Text style={styles.triggerText}>
                                {formatTrigger(stage.trigger, stage.minLevel, stage.itemName)}
                            </Text>
                        </View>
                    )}
                    <TouchableOpacity
                        style={[
                            styles.stageCard,
                            stage.id === pokemonId && styles.currentStage,
                        ]}
                        activeOpacity={stage.id === pokemonId ? 1 : 0.6}
                        onPress={() => handleStagePress(stage.id, stage.name)}
                        disabled={loadingId !== null}
                    >
                        {loadingId === stage.id ? (
                            <View style={styles.spriteLoading}>
                                <ActivityIndicator size="small" color={accentColor} />
                            </View>
                        ) : (
                            <Image
                                source={{ uri: stage.spriteUrl }}
                                style={[
                                    styles.sprite,
                                    stage.id !== pokemonId && styles.spriteInactive,
                                ]}
                                resizeMode="contain"
                            />
                        )}
                        <Text style={styles.stageName}>{formatName(stage.name)}</Text>
                        <Text style={styles.stageId}>#{String(stage.id).padStart(3, '0')}</Text>
                    </TouchableOpacity>
                </React.Fragment>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        paddingBottom: 24,
    },
    centered: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    message: {
        fontSize: 15,
        color: '#999',
    },
    stageCard: {
        alignItems: 'center',
        padding: 8,
        borderRadius: 12,
    },
    currentStage: {
        backgroundColor: 'rgba(0,0,0,0.04)',
    },
    sprite: {
        width: 80,
        height: 80,
    },
    spriteInactive: {
        opacity: 0.75,
    },
    spriteLoading: {
        width: 80,
        height: 80,
        alignItems: 'center',
        justifyContent: 'center',
    },
    stageName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginTop: 4,
    },
    stageId: {
        fontSize: 12,
        color: '#999',
        marginTop: 2,
    },
    arrowContainer: {
        alignItems: 'center',
        marginVertical: 8,
    },
    arrow: {
        fontSize: 22,
        fontWeight: '700',
    },
    triggerText: {
        fontSize: 12,
        color: '#666',
        marginTop: 2,
    },
});

export default EvolutionTab;
