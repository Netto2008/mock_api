/**
 * Dashboard Feature
 * 
 * Responsável pela exibição da tela inicial do aplicativo.
 * Apresenta resumo, estatísticas e acesso rápido a outras features.
 * 
 * Telas:
 * - DashboardScreen: Tela principal com resumo
 * 
 * Services:
 * - dashboardService.getResume(): Obter resumo do sistema
 * 
 * Hooks:
 * - useDashboard(): Hook para gerenciar estado do dashboard
 * 
 * Endpoints:
 * - GET /api/dashboard
 */

export const dashboardFeature = {
  name: 'dashboard',
  screens: ['DashboardScreen'],
  services: ['dashboardService'],
  endpoints: ['/api/dashboard'],
};

export default dashboardFeature;
