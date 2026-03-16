import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { PokemonDetail } from '../types/pokemon';

interface UIContextType {
    searchPokemon: string;
    setSearchPokemon: (pokemon: string) => void;
    selectedPokemon: PokemonDetail | null;
    isModalVisible: boolean;
    openModal: (pokemon: PokemonDetail) => void;
    closeModal: () => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [searchPokemon, setSearchPokemon] = useState('');
    const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetail | null>(null);
    const [isModalVisible, setIsModalVisible] = useState(false);

    const openModal = useCallback((pokemon: PokemonDetail) => {
        setSelectedPokemon(pokemon);
        setIsModalVisible(true);
    }, []);

    const closeModal = useCallback(() => {
        setSelectedPokemon(null);
        setIsModalVisible(false);
    }, []);

    const value = useMemo(() => ({
        searchPokemon,
        setSearchPokemon,
        selectedPokemon,
        isModalVisible,
        openModal,
        closeModal,
    }), [searchPokemon, setSearchPokemon, selectedPokemon, isModalVisible, openModal, closeModal]);

    return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
    
};

export const useUI = () => {
    const context = useContext(UIContext);
    if (!context) {
        throw new Error('useUI must be used within a UIProvider');
    }
    return context;
};