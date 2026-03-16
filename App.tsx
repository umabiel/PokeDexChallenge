import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider, MD3LightTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { UIProvider } from './src/context/UIContext';
import HomeScreen from './src/screens/HomeScreen';

// QueryClient es la instancia central de TanStack Query
// Se crea UNA vez fuera del componente — si lo creas dentro,
// cada render crearía un cache nuevo y perderías todos los datos
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// Customizamos el tema de Paper con colores que hacen sentido para la app
const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#E53935',     // Rojo — color principal
    secondary: '#1A1A1A',   // Negro — textos
  },
};

export default function App() {
  return (
    // El orden de los providers importa:
    // QueryClientProvider: más externo — cualquier componente puede usar useQuery
    // PaperProvider: segundo — habilita Paper components y Portal para el Modal
    // SafeAreaProvider: tercero — calcula los márgenes seguros del dispositivo
    // UIProvider: más interno — nuestro estado de UI
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={theme}>
        <SafeAreaProvider>
          <UIProvider>
            <HomeScreen />
          </UIProvider>
        </SafeAreaProvider>
      </PaperProvider>
    </QueryClientProvider>
  );
}