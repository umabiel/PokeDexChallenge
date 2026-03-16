import React from 'react';
import { jest } from '@jest/globals';
import { render, waitFor } from '@testing-library/react-native';
import axios from 'axios';
import HomeScreen from '../screens/HomeScreen';
import { createWrapper } from './testUtils';
import { mockPokemonList } from './mocks/pokemonData';

// jest.mock reemplaza el módulo COMPLETO de axios por una versión falsa
// Todos los métodos (get, post, create, etc.) se convierten en jest.fn()
// que puedes controlar: qué devuelven, cuántas veces se llamar`on, etc.
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

// Nuestro código usa axios.create() para crear una instancia
// Necesitamos que esa instancia también esté mockeada
// Esto crea un objeto falso que imita la instancia de axios
const mockAxiosInstance = {
  get: jest.fn(),
  interceptors: {
    request: { use: jest.fn(), eject: jest.fn() },
    response: { use: jest.fn(), eject: jest.fn() },
  },
};

// Cuando nuestro código llame axios.create(), recibirá nuestro mock
mockedAxios.create.mockReturnValue(mockAxiosInstance as any);

// Helper: configura los mocks para simular una respuesta exitosa completa
// Primero el endpoint de lista, luego un GET por cada Pokémon de detalle
const mockSuccessfulResponse = () => {
  mockAxiosInstance.get
    // Primera llamada: GET /pokemon?limit=20 → devuelve la lista
    .mockResolvedValueOnce({
      data: {
        results: mockPokemonList.map((p) => ({
          name: p.name,
          url: `https://pokeapi.co/api/v2/pokemon/${p.id}`,
        })),
      },
    })
    // Siguientes 3 llamadas: GET /pokemon/{id} → detalle de cada uno
    .mockResolvedValueOnce({ data: mockPokemonList[0] })
    .mockResolvedValueOnce({ data: mockPokemonList[1] })
    .mockResolvedValueOnce({ data: mockPokemonList[2] });
};

describe('HomeScreen', () => {
  // beforeEach se ejecuta ANTES de cada test
  // Limpia todos los mocks para que un test no contamine al siguiente
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the screen title and search bar', async () => {
    mockSuccessfulResponse();

    const { Wrapper } = createWrapper();
    const { getByText, getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    // Estos elementos son estáticos — no dependen de la API
    // No necesitan waitFor porque se renderizan inmediatamente
    expect(getByText('Pokédex')).toBeTruthy();
    expect(getByTestId('search-bar')).toBeTruthy();
  });

  it('displays loading indicator while fetching data', async () => {
    // Este mock NUNCA resuelve — simula un request que está en vuelo
    // new Promise(() => {}) es una promesa que queda pendiente eternamente
    mockAxiosInstance.get.mockReturnValue(new Promise(() => {}));

    const { Wrapper } = createWrapper();
    const { getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    // Mientras la API "carga", debe aparecer el loading indicator
    expect(getByTestId('loading-indicator')).toBeTruthy();
  });

  it('displays Pokemon list after successful API response', async () => {
    mockSuccessfulResponse();

    const { Wrapper } = createWrapper();
    const { getByText } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    // waitFor reintenta la aserción hasta que pase o timeout (default 1s)
    // Es necesario porque la API es async — los datos no aparecen
    // en el primer render, sino después de que la promesa se resuelve
    await waitFor(() => {
      expect(getByText('Bulbasaur')).toBeTruthy();
      expect(getByText('Charmander')).toBeTruthy();
      expect(getByText('Pikachu')).toBeTruthy();
    });
  });

  it('displays error state when API call fails', async () => {
    // mockRejectedValueOnce simula un request que falla
    mockAxiosInstance.get.mockRejectedValueOnce(new Error('Network Error'));

    const { Wrapper } = createWrapper();
    const { getByTestId } = render(
      <Wrapper>
        <HomeScreen />
      </Wrapper>
    );

    // Después de que falla, deben aparecer el contenedor de error y el botón retry
    await waitFor(() => {
      expect(getByTestId('error-container')).toBeTruthy();
      expect(getByTestId('retry-button')).toBeTruthy();
    });
  });
});