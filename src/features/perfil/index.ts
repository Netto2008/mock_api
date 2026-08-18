/**
 * Perfil Feature
 * 
 * Responsável por exibir dados pessoais do usuário logado.
 * 
 * Telas:
 * - PerfilScreen: Dados pessoais e configurações
 * 
 * Services:
 * - perfilService.obter(): Obter dados do usuário
 * 
 * Hooks:
 * - usePerfil(): Hook para obter dados do perfil
 * 
 * Endpoints:
 * - GET /api/me
 */

export const perfilFeature = {
  name: 'perfil',
  screens: ['PerfilScreen'],
  services: ['perfilService'],
  endpoints: ['/api/me'],
};

export default perfilFeature;
