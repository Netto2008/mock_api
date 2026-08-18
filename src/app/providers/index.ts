/**
 * Global Providers
 * 
 * Exporta todos os providers globais da aplicação.
 * 
 * Providers necessários:
 * - AuthProvider: Gerencia estado de autenticação
 * - ApiProvider: Configura cliente HTTP
 * - ThemeProvider: Tema e estilo global
 */

export interface AppProvidersConfig {
  apiBaseUrl: string;
  apiTimeout: number;
  environment: 'development' | 'production';
}

export const defaultProvidersConfig: AppProvidersConfig = {
  apiBaseUrl: 'http://localhost:3000',
  apiTimeout: 10000,
  environment: 'development',
};

export default defaultProvidersConfig;
