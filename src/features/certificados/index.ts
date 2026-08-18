/**
 * Certificados Feature
 * 
 * Responsável por listar e exibir certificados de conclusão.
 * 
 * Telas:
 * - CertificadosListScreen: Lista de certificados
 * - CertificadoDetailScreen: Detalhes do certificado
 * 
 * Services:
 * - certificadosService.listar(): Listar certificados
 * - certificadosService.obter(id): Obter detalhes
 * 
 * Endpoints:
 * - GET /api/certificados
 * - GET /api/certificados/{id}
 */

export const certificadosFeature = {
  name: 'certificados',
  screens: ['CertificadosListScreen', 'CertificadoDetailScreen'],
  services: ['certificadosService'],
  endpoints: ['/api/certificados', '/api/certificados/{id}'],
};

export default certificadosFeature;
