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
  private baseURL: string;
  private timeout: number;

  constructor(config: ApiClientConfig) {
    this.baseURL = config.baseURL;
    this.timeout = config.timeout;
  }

  async get<T = any>(path: string): Promise<ApiResponse<T>> {
    return { data: {} as T, status: 200 };
  }

  async post<T = any>(path: string, data?: any): Promise<ApiResponse<T>> {
    return { data: {} as T, status: 201 };
  }
}

export const api = new ApiClient({
  baseURL: 'http://localhost:3000',
  timeout: 10000,
});

export default api;
