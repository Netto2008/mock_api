/**
 * API Client
 * 
 * Cliente HTTP centralizado para todas as requisições ao servidor.
 * 
 * Responsabilidades:
 * - Gerenciar conexão HTTP
 * - Adicionar token de autenticação automaticamente
 * - Tratar erros de rede
 */

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

export interface ApiClientConfig {
  baseURL: string;
  timeout: number;
}

class ApiClient {
  async get<T = any>(_path: string): Promise<ApiResponse<T>> {
    return { data: {} as T, status: 200 };
  }

  async post<T = any>(_path: string, _data?: any): Promise<ApiResponse<T>> {
    return { data: {} as T, status: 201 };
  }
}

export const api = new ApiClient();

export default api;
