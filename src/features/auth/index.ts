/**
 * Auth Feature
 * 
 * Responsável pela autenticação do usuário no aplicativo.
 * 
 * Telas:
 * - LoginScreen: Tela de login
 * 
 * Services:
 * - authService.login(): Realiza login
 * 
 * Hooks:
 * - useLogin(): Hook para gerenciar login
 * - useAuth(): Hook para acessar estado de autenticação
 * 
 * Endpoints:
 * - POST /api/login
 * - GET /api/me
 */

export const authFeature = {
  name: 'auth',
  screens: ['LoginScreen'],
  services: ['authService'],
  endpoints: ['/api/login', '/api/me'],
};

export default authFeature;
