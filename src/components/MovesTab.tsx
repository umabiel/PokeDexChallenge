import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { PokemonMove } from '../types/pokemon';
import { formatName } from '../utils/pokemon';

interface MovesTabProps {
    moves: PokemonMove[];
    accentColor: string;
}

const getMethodLabel = (move: PokemonMove): string => {
    const detail = move.version_group_details[move.version_group_details.length - 1];
    if (!detail) return '';
    const method = detail.move_learn_method.name;
    const level = detail.level_learned_at;
    if (method === 'level-up' && level > 0) return `Lv. ${level}`;
    if (method === 'machine') return 'Machine';
    if (method === 'egg') return 'Egg';
    if (method === 'tutor') return 'Tutor';
    if (method === 'level-up') return 'Lv. 1';
    return formatName(method.replace(/-/g, ' '));
};

const getSortKey = (move: PokemonMove): { priority: number; level: number; name: string } => {
    const detail = move.version_group_details[move.version_group_details.length - 1];
    const method = detail?.move_learn_method.name || '';
    const level = detail?.level_learned_at || 0;
    if (method === 'level-up') return { priority: 0, level, name: move.move.name };
    return { priority: 1, level: 0, name: move.move.name };
};

const MovesTab: React.FC<MovesTabProps> = ({ moves, accentColor }) => {
    const sortedMoves = useMemo(() => {
        return [...moves].sort((a, b) => {
            const ka = getSortKey(a);
            const kb = getSortKey(b);
            if (ka.priority !== kb.priority) return ka.priority - kb.priority;
            if (ka.level !== kb.level) return ka.level - kb.level;
            return ka.name.localeCompare(kb.name);
        });
    }, [moves]);

    return (
        <View style={styles.container}>
            {sortedMoves.map((m) => {
                const label = getMethodLabel(m);
                return (
                    <View key={m.move.name} style={styles.row}>
                        <Text style={styles.moveName}>
                            {formatName(m.move.name.replace(/-/g, ' '))}
                        </Text>
                        <View style={[styles.chip, { backgroundColor: accentColor + '20' }]}>
                            <Text style={[styles.chipText, { color: accentColor }]}>{label}</Text>
                        </View>
                    </View>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingBottom: 24,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#EEE',
    },
    moveName: {
        fontSize: 14,
        color: '#333',
        flex: 1,
    },
    chip: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginLeft: 8,
    },
    chipText: {
        fontSize: 12,
        fontWeight: '600',
    },
});

export default MovesTab;
