/**
 * Componente raiz da aplicação
 * 
 * Responsável por:
 * - Configurar providers globais
 * - Definir o navegador raiz
 * - Gerenciar o estado de autenticação
 */

import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { PaperProvider } from 'react-native-paper';

/**
 * TODO: Implementar providers reais
 * - AuthProvider
 * - ApiProvider
 * - ThemeProvider
 */

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    /**
     * Simular verificação de autenticação
     * TODO: Implementar verificação real do token armazenado
     */
    const bootstrapAsync = async () => {
      try {
        // Delay simulado para splash screen
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // TODO: Verificar token em storage
        // const token = await storage.getToken();
        // setIsSignedIn(!!token);
        setIsSignedIn(true);
      } catch (e) {
        console.error('Failed to restore token:', e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  /**
   * Renderização condicional baseada no estado de autenticação
   */
  return (
    <PaperProvider>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {isLoading ? (
            <>{/* Placeholder: splash screen */}</>
          ) : isSignedIn ? (
            <>{/* Placeholder: MainStack */}</>
          ) : (
            <>{/* Placeholder: AuthStack */}</>
          )}
        </View>
        <StatusBar style="dark" />
      </View>
    </PaperProvider>
  );
}

/**
 * Próximas etapas:
 * 
 * 1. Criar RootNavigator com navegação condicional
 * 2. Implementar AuthProvider
 * 3. Implementar ApiClient
 * 4. Criar StorageService
 * 5. Implementar primeiras telas (Login, Dashboard)
 * 
 * Referência: docs/arquitetura.md - Seção 4 (Comunicação com a API)
 */
