/**
 * Treinamentos Feature
 * 
 * Responsável por listar, filtrar e exibir detalhes de treinamentos.
 * 
 * Telas:
 * - TreinamentosListScreen: Lista de treinamentos com filtros
 * - TreinamentoDetailScreen: Detalhes do treinamento
 * 
 * Services:
 * - treinamentosService.listar(): Listar treinamentos
 * - treinamentosService.obter(id): Obter detalhes
 * - treinamentosService.obterCompleto(id): Detalhes com relacionamentos
 * 
 * Endpoints:
 * - GET /api/treinamentos
 * - GET /api/treinamentos/{id}
 * - GET /api/treinamentos/{id}/completo
 */

export const treinamentosFeature = {
  name: 'treinamentos',
  screens: ['TreinamentosListScreen', 'TreinamentoDetailScreen'],
  services: ['treinamentosService'],
  endpoints: ['/api/treinamentos', '/api/treinamentos/{id}', '/api/treinamentos/{id}/completo'],
};

export default treinamentosFeature;
