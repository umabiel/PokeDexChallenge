import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { UIProvider } from '../context/UIContext';

// Creamos un QueryClient NUEVO para cada test
// ¿Por qué nuevo cada vez? Porque los tests deben ser independientes
// Si un test deja datos en cache, el siguiente test los leería
// y sus resultados dependerían del orden de ejecución — eso es un bug
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,   // En tests, no queremos retries — si falla, falla
        gcTime: 0,      // No cachear entre tests
      },
    },
  });

interface WrapperProps {
  children: React.ReactNode;
}

// Esta función retorna un Wrapper fresco cada vez que la llamas
export const createWrapper = () => {
  const queryClient = createTestQueryClient();

  const Wrapper: React.FC<WrapperProps> = ({ children }) => (
    <QueryClientProvider client={queryClient}>
      <PaperProvider>
        {/* SafeAreaProvider necesita initialMetrics en testing
            porque no hay un dispositivo real del cual leer los insets */}
        <SafeAreaProvider
          initialMetrics={{
            frame: { x: 0, y: 0, width: 0, height: 0 },
            insets: { top: 0, left: 0, right: 0, bottom: 0 },
          }}
        >
          <UIProvider>{children}</UIProvider>
        </SafeAreaProvider>
      </PaperProvider>
    </QueryClientProvider>
  );

  return { Wrapper, queryClient };
};