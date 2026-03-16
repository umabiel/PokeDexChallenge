module.exports = {
    // jest-expo es el preset que entiende React Native + Expo
    // Configura automáticamente el transformer de Babel, los mocks
    // de módulos nativos, y el entorno de testing
    preset: 'jest-expo',
  
    // Estas librerías vienen como ESModules, pero Jest necesita CommonJS
    // Este regex le dice a Jest: "transforma estas librerías, no las ignores"
    // Sin esto, obtienes "SyntaxError: Cannot use import statement outside a module"
    transformIgnorePatterns: [
      'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|react-native-paper|react-native-vector-icons|react-native-safe-area-context|@tanstack/.*)',
    ],
  
    // Extensiones que Jest reconoce, en orden de prioridad
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  
    // Dónde buscar archivos de test
    testMatch: ['**/__tests__/**/*.test.{ts,tsx}'],
  
    // Qué archivos incluir en el reporte de coverage
    collectCoverageFrom: [
      'src/**/*.{ts,tsx}',
      '!src/**/*.d.ts',
      '!src/__tests__/**',
    ],
  };