import React, {useState, useEffect, useCallback} from 'react';
import { StyleSheet } from "react-native";
import { Searchbar as PaperSearchBar } from 'react-native-paper';
import { useUI } from '../context/UIContext';

const DEBOUNCE_MS = 300;

const SearchBar: React.FC = () => {
    const { setSearchPokemon } = useUI();

    const [localValue, setLocalValue] = useState('');

    useEffect(() => {
      const timer = setTimeout(() => {
        setSearchPokemon(localValue);
      }, DEBOUNCE_MS);

      return () => clearTimeout(timer);
    }, [localValue, setSearchPokemon]);

    const handleChange = useCallback((text: string) => {
      setLocalValue(text);
    }, []);

    const handleClear = useCallback(() => {
      setLocalValue('');
      setSearchPokemon('');
    }, [setSearchPokemon]);

    return (
      <PaperSearchBar
        testID="search-bar"
        placeholder="Buscar Pokemon..."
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
      marginHorizontal: 8,
      marginVertical: 8,
      elevation: 2,
      borderRadius: 12,
    },
    input: {
      fontSize: 16,
    },
  });

  export default React.memo(SearchBar);
