import React, {useState, useEffect, useCallback} from 'react';
import { StyleSheet } from "react-native";
import { Searchbar as PaperSearchBar } from 'react-native-paper';
import { useUI } from '../context/UIContext';

const DEBOUNCE_MS = 300;

const SearchBar: React.FC = () => {
    const { setSearchPokemon } = useUI();

    // Estado LOCAL — se actualiza inmediato para que el input sea responsive
    const [localValue, setLocalValue] = useState('');
  
    // Este useEffect implementa el debounce:
    // Cada vez que localValue cambia, programa un setTimeout de 300ms
    // Si el usuario escribe otra letra antes de los 300ms, el cleanup
    // cancela el timer anterior y programa uno nuevo
    // Solo cuando el usuario PARA de escribir por 300ms, se actualiza el Context
    useEffect(() => {
      const timer = setTimeout(() => {
        setSearchPokemon(localValue);
      }, DEBOUNCE_MS);
  
      // Cleanup: se ejecuta ANTES del siguiente efecto o al desmontar
      return () => clearTimeout(timer);
    }, [localValue, setSearchPokemon]);
  
    const handleChange = useCallback((text: string) => {
      setLocalValue(text);
    }, []);
  
    const handleClear = useCallback(() => {
      setLocalValue('');
      setSearchPokemon('');  // Actualiza el Context inmediato al limpiar, sin esperar debounce
    }, [setSearchPokemon]);
  
    return (
      <PaperSearchBar
        testID="search-bar"
        placeholder="Buscar Pokémon..."
        value={localValue}
        onChangeText={handleChange}
        onClearIconPress={handleClear}
        style={styles.searchbar}
        inputStyle={styles.input}
      />
    );
  };
  
  const styles = StyleSheet.create({
    searchbar: {
      marginHorizontal: 16,
      marginVertical: 12,
      elevation: 2,
      borderRadius: 12,
    },
    input: {
      fontSize: 16,
    },
  });
  
  export default React.memo(SearchBar);