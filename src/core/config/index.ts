/**
 * Configuration
 * 
 * Centraliza todas as variáveis de configuração do aplicativo.
 * 
 * IMPORTANTE: Mudanças neste arquivo afetam toda a aplicação.
 * Se a URL da API mudar, apenas este arquivo precisa ser modificado.
 */

export const config = {
  api: {
    baseUrl: 'http://localhost:3000',
    timeout: 10000,
  },
  storage: {
    tokenKey: '@treinamentos_token',
    userKey: '@treinamentos_user',
  },
  environment: 'development',
};

export default config;
