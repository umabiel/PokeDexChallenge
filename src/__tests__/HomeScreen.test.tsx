import React from 'react';
import { jest } from '@jest/globals';
import { render, waitFor, fireEvent } from '@testing-library/react-native';
import HomeScreen from '../screens/HomeScreen';
import { createWrapper } from './testUtils';
import { mockPokemonList } from './mocks/pokemonData';

jest.mock('../api/pokemonApi', () => ({
  getPokemonPage: jest.fn(),
  POKEMON_LIMIT: 20,
}));

import { getPokemonPage } from '../api/pokemonApi';
const mockedGetPokemonPage = getPokemonPage as jest.MockedFunction<typeof getPokemonPage>;

describe('HomeScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renderiza el titulo de la pantalla y la barra de busqueda', async () => {
    mockedGetPokemonPage.mockResolvedValueOnce(mockPokemonList);

    const { Wrapper } = createWrapper();
    const { getByText, getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    expect(getByText('Pokedex')).toBeTruthy();
    expect(getByTestId('search-bar')).toBeTruthy();
  });

  it('muestra indicador de carga mientras obtiene datos', async () => {
    mockedGetPokemonPage.mockReturnValue(new Promise(() => {}));

    const { Wrapper } = createWrapper();
    const { getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('muestra la lista de Pokemon tras respuesta exitosa de la API', async () => {
    mockedGetPokemonPage.mockResolvedValueOnce(mockPokemonList);

    const { Wrapper } = createWrapper();
    const { getByText } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    await waitFor(() => {
      expect(getByText('Bulbasaur')).toBeTruthy();
      expect(getByText('Charmander')).toBeTruthy();
      expect(getByText('Pikachu')).toBeTruthy();
    });
  });

  it('muestra estado de error cuando falla la llamada a la API', async () => {
    mockedGetPokemonPage.mockRejectedValueOnce(new Error('Network Error'));

    const { Wrapper } = createWrapper();
    const { getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    await waitFor(() => {
      expect(getByTestId('error-container')).toBeTruthy();
      expect(getByTestId('retry-button')).toBeTruthy();
    });
  });

  it('filtra la lista de Pokemon al usar la barra de busqueda', async () => {
    mockedGetPokemonPage.mockResolvedValueOnce(mockPokemonList);

    const { Wrapper } = createWrapper();
    const { getByTestId, getByText, queryByText } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    await waitFor(() => {
      expect(getByText('Bulbasaur')).toBeTruthy();
    });

    fireEvent.changeText(getByTestId('search-bar'), 'pika');

    // Esperar a que el debounce de 300ms se ejecute y la lista se re-filtre
    await waitFor(() => {
      expect(getByText('Pikachu')).toBeTruthy();
      expect(queryByText('Bulbasaur')).toBeNull();
      expect(queryByText('Charmander')).toBeNull();
    });
  });

  it('abre el modal al presionar una card de Pokemon y lo cierra', async () => {
    mockedGetPokemonPage.mockResolvedValueOnce(mockPokemonList);

    const { Wrapper } = createWrapper();
    const { getByTestId, getByText, queryByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    await waitFor(() => {
      expect(getByText('Bulbasaur')).toBeTruthy();
    });

    // Presionar la card de Bulbasaur (id=1)
    fireEvent.press(getByTestId('pokemon-card-1'));

    await waitFor(() => {
      expect(getByTestId('pokemon-modal')).toBeTruthy();
      // Verificar que los datos del pokemon aparecen en el modal (peso en kg)
      expect(getByText('6.9 kg')).toBeTruthy();
    });

    // Cerrar el modal
    fireEvent.press(getByTestId('modal-close-button'));

    await waitFor(() => {
      expect(queryByTestId('pokemon-modal')).toBeNull();
    });
  });
});
